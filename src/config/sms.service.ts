
import axios from 'axios'
import { Prisma } from '@prisma/client'
import { envs } from './envs'
import { prisma } from '../data/postgres'

interface ClaroSendResponse {
  sms_sent?: number
  sms_message?: string
  message_id?: string
  id?: string
  status?: string
  code?: string | number
  message?: string
  [key: string]: unknown
}

interface ClaroErrorShape {
  message: string
  code?: string | number
  status?: number
  details?: unknown
  retryable: boolean
}

const claroClient = axios.create({
  baseURL: envs.CLARO_SMS_BASE_URL,
  timeout: envs.CLARO_SMS_TIMEOUT_MS,
})

const RETRYABLE_PROVIDER_CODES = new Set(['50.000', '50.001', '503'])
const QUEUED_PROVIDER_STATUSES = new Set(['PROCESSING', 'PENDING', 'QUEUED'])
const DUPLICATE_MESSAGE_ID_CODE = '40.309'

function getAcceptedProviderStatuses(): Set<string> {
  const raw = String(envs.CLARO_SMS_ACCEPTED_STATUSES || 'READY,SENT')
  const parsed = raw
    .split(',')
    .map((status) => status.trim().toUpperCase())
    .filter(Boolean)

  return new Set(parsed.length ? parsed : ['READY', 'SENT'])
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function isValidE164(phone: string): boolean {
  return /^\+[1-9]\d{7,14}$/.test(phone)
}

function normalizeProviderCode(code?: string | number): string | undefined {
  if (code === undefined || code === null) return undefined
  return String(code).trim()
}

function isRetryableStatus(status?: number): boolean {
  if (!status) return true
  return status === 408 || status === 429 || status >= 500
}

function shouldRetryByCode(code?: string | number): boolean {
  const providerCode = normalizeProviderCode(code)
  if (!providerCode) return false
  return RETRYABLE_PROVIDER_CODES.has(providerCode)
}

function buildExternalMessageId(context: string, userId?: number): string {
  const safeContext = String(context || 'SMS').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10)
  const uid = userId ? String(userId) : 'ANON'
  const nonce = Math.random().toString(36).slice(2, 8).toUpperCase()
  return `${safeContext}-${uid}-${Date.now().toString(36).toUpperCase()}-${nonce}`.slice(0, 40)
}

function getWebOtpDomain(frontendUrl?: string): string {
  const fallbackDomain = 'app.lacarreta.com.gt'

  try {
    return new URL(String(frontendUrl || envs.FRONTEND_URL)).hostname || fallbackDomain
  } catch {
    return fallbackDomain
  }
}

export function buildOtpSmsBody(label: string, code: string, frontendUrl?: string): string {
  const domain = getWebOtpDomain(frontendUrl)
  return `${label}: ${code}.\n\n@${domain} #${code}`
}

function toClaroMsisdn(destination: string): string {
  return destination.replace(/^\+/, '')
}

function toPrismaJsonValue(value: unknown): Prisma.InputJsonValue | null | undefined {
  if (value === undefined) return undefined

  try {
    const normalized = JSON.parse(JSON.stringify(value)) as unknown

    if (normalized === null) return null
    if (typeof normalized === 'string' || typeof normalized === 'number' || typeof normalized === 'boolean') {
      return normalized
    }

    if (Array.isArray(normalized) || (typeof normalized === 'object' && normalized !== null)) {
      return normalized as Prisma.InputJsonValue
    }
  } catch {
    return undefined
  }

  return undefined
}

function normalizeClaroError(error: unknown): ClaroErrorShape {
  if (axios.isAxiosError(error)) {
    const responseData = (error.response?.data ?? {}) as Record<string, unknown>
    const providerMessage =
      (typeof responseData.message === 'string' && responseData.message) ||
      (typeof responseData.error === 'string' && responseData.error) ||
      error.message ||
      'Error enviando SMS con Claro'

    const providerCode =
      (typeof responseData.code === 'string' || typeof responseData.code === 'number')
        ? (responseData.code as string | number)
        : undefined

    const status = error.response?.status
    return {
      message: providerMessage,
      code: providerCode,
      status,
      details: responseData,
      retryable: isRetryableStatus(status) || shouldRetryByCode(providerCode),
    }
  }

  if (error && typeof error === 'object') {
    const err = error as { message?: string; code?: string | number; status?: number; details?: unknown }
    const message = err.message || 'Error enviando SMS con Claro'
    return {
      message,
      code: err.code,
      status: err.status,
      details: err.details,
      retryable: isRetryableStatus(err.status) || shouldRetryByCode(err.code),
    }
  }

  if (error instanceof Error) {
    return { message: error.message, retryable: true }
  }

  return { message: 'Error enviando SMS con Claro', retryable: true }
}

function isClaroAcceptedResponse(providerResponse: ClaroSendResponse): boolean {
  const providerCode = normalizeProviderCode(providerResponse.code)
  if (providerCode === DUPLICATE_MESSAGE_ID_CODE) return true

  if (providerResponse.sms_sent === 1) return true

  const acceptedProviderStatuses = getAcceptedProviderStatuses()
  const normalizedStatus = String(providerResponse.status ?? '').trim().toUpperCase()
  if (normalizedStatus && acceptedProviderStatuses.has(normalizedStatus)) return true

  if (normalizedStatus && QUEUED_PROVIDER_STATUSES.has(normalizedStatus)) {
    return envs.CLARO_SMS_ACCEPT_QUEUED_STATUSES === true
  }

  return false
}

async function sendWithPost(msisdn: string, body: string, externalId: string) {
  return claroClient.post<ClaroSendResponse>(envs.CLARO_SMS_SEND_PATH, {
    msisdn,
    message: body,
    id: externalId,
  }, {
    params: {
      msisdn,
      message: body,
      id: externalId,
      api_key: envs.CLARO_SMS_API_KEY,
    },
  })
}

async function sendWithGet(msisdn: string, body: string, externalId: string) {
  return claroClient.get<ClaroSendResponse>(envs.CLARO_SMS_SEND_PATH, {
    params: {
      msisdn,
      message: body,
      id: externalId,
      api_key: envs.CLARO_SMS_API_KEY,
    },
  })
}

async function sendToClaro(msisdn: string, body: string, externalId: string) {
  const preferredMethod = String(envs.CLARO_SMS_HTTP_METHOD || 'POST').toUpperCase()

  try {
    if (preferredMethod === 'GET') {
      return await sendWithGet(msisdn, body, externalId)
    }
    return await sendWithPost(msisdn, body, externalId)
  } catch (firstError) {
    const normalized = normalizeClaroError(firstError)
    const normalizedCode = normalizeProviderCode(normalized.code)
    const fallbackAllowed = preferredMethod === 'GET'
      ? normalized.status === 404 || normalized.status === 405
      : normalized.status === 404 || normalized.status === 405 || normalized.status === 415 ||
      (normalized.status === 400 && normalizedCode === '40001')

    if (!fallbackAllowed) throw firstError

    if (preferredMethod === 'GET') {
      return sendWithPost(msisdn, body, externalId)
    }

    return sendWithGet(msisdn, body, externalId)
  }
}

export async function sendSms(
  to: string,
  body: string,
  context: string,
  userId?: number,
  options?: { ip?: string, userAgent?: string }
) {
  const destination = String(to ?? '').trim()
  if (!isValidE164(destination)) {
    const invalidPhoneError: any = new Error("Invalid destination phone format. Expected E.164 format.");
    invalidPhoneError.code = "INVALID_PHONE_FORMAT";
    invalidPhoneError.status = 400;

    try {
      await prisma.smsAudit.create({
        data: {
          to: destination || "N/A",
          body,
          status: 'FAILED',
          context: context.toUpperCase(),
          usuarioId: userId,
          ip: options?.ip,
          userAgent: options?.userAgent,
          metadata: {
            error: invalidPhoneError.message,
            code: invalidPhoneError.code,
          }
        }
      })
    } catch (logError) {
      console.error('Failed to log invalid phone SMS attempt:', logError)
    }

    throw invalidPhoneError;
  }

  try {
    const msisdn = toClaroMsisdn(destination)
    const maxRetries = Math.max(0, Number(envs.CLARO_SMS_MAX_RETRIES ?? 2))
    const retryDelayMs = Math.max(100, Number(envs.CLARO_SMS_RETRY_DELAY_MS ?? 700))
    const externalId = buildExternalMessageId(context, userId)

    let lastError: unknown
    let attempt = 0

    while (attempt <= maxRetries) {
      attempt += 1
      try {
        const response = await sendToClaro(msisdn, body, externalId)
        const providerResponse = response.data || {}

        if (!isClaroAcceptedResponse(providerResponse)) {
          const providerFailure: any = new Error(
            String(providerResponse.sms_message ?? providerResponse.message ?? 'No se pudo enviar el SMS en Claro')
          )
          providerFailure.code = providerResponse.code
          providerFailure.status = response.status
          providerFailure.details = providerResponse
          throw providerFailure
        }

        const message = {
          sid: String(providerResponse.message_id ?? providerResponse.id ?? externalId),
          status: providerResponse.sms_sent === 1 ? 'SENT' : String(providerResponse.status ?? 'ACCEPTED'),
          provider: 'CLARO',
          raw: providerResponse,
        }

        try {
          await prisma.smsAudit.create({
            data: {
              to: destination,
              body,
              sid: message.sid,
              status: message.status,
              context: context.toUpperCase(),
              usuarioId: userId,
              ip: options?.ip,
              userAgent: options?.userAgent,
              metadata: {
                provider: 'CLARO',
                attempts: attempt,
                externalId,
                providerStatus: providerResponse.status,
                providerCode: providerResponse.code,
                providerRawResponse: toPrismaJsonValue(providerResponse),
              },
            }
          })
        } catch (auditError) {
          console.error('Failed to log SMS success audit:', auditError)
        }

        return message
      } catch (attemptError) {
        lastError = attemptError
        const normalized = normalizeClaroError(attemptError)

        if (!normalized.retryable || attempt > maxRetries) {
          throw attemptError
        }

        await sleep(retryDelayMs * attempt)
      }
    }

    throw lastError
  } catch (error: any) {
    const normalizeClaro = normalizeClaroError(error)
    const normalizedDetails = toPrismaJsonValue(normalizeClaro.details)
    const metadata: Prisma.InputJsonObject = {
      error: normalizeClaro.message,
      ...(normalizeClaro.code !== undefined ? { code: normalizeClaro.code } : {}),
      ...(normalizedDetails !== undefined ? { details: normalizedDetails } : {}),
    }

    console.error('Error sending SMS:', {
      message: normalizeClaro.message,
      code: normalizeClaro.code,
      status: normalizeClaro.status,
      details: normalizeClaro.details,
      retryable: normalizeClaro.retryable,
    })

    try {
      await prisma.smsAudit.create({
        data: {
          to: destination,
          body,
          status: 'FAILED',
          context: context.toUpperCase(),
          usuarioId: userId,
          ip: options?.ip,
          userAgent: options?.userAgent,
          metadata,
        }
      })
    } catch (logError) {
      console.error('Failed to log SMS failure:', logError)
    }

    const providerError: any = new Error(normalizeClaro.message)
    providerError.code = normalizeClaro.code
    providerError.status = normalizeClaro.status
    providerError.details = normalizeClaro.details
    providerError.retryable = normalizeClaro.retryable

    throw providerError
  }
}
