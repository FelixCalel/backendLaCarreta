
import twilio from 'twilio'
import { envs } from './envs'
import { prisma } from '../data/postgres'

const client = twilio(
  envs.TWILIO_ACCOUNT_SID,
  envs.TWILIO_AUTH_TOKEN,
  {
    httpClient: new twilio.RequestClient({
      timeout: 30000,
      keepAlive: false,
    })
  }
)

export async function sendSms(
  to: string,
  body: string,
  context: string,
  userId?: number,
  options?: { ip?: string, userAgent?: string }
) {
  const destination = String(to ?? "").trim();
  if (!/^\+[1-9]\d{7,14}$/.test(destination)) {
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
    const message = await client.messages.create({
      to: destination,
      body,
      messagingServiceSid: envs.TWILIO_MESSAGING_SERVICE_SID,
    })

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
        }
      })
    } catch (auditError) {
      console.error('Failed to log SMS success audit:', auditError)
    }

    return message
  } catch (error: any) {
    // Improved logging for production diagnostics
    console.error('Error sending SMS:', {
      message: error.message,
      code: error.code,
      status: error.status,
      stack: error.stack,
      moreInfo: error.moreInfo,
      details: error.details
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
          metadata: {
            error: error.message,
            code: error.code,
            details: error.details
          }
        }
      })
    } catch (logError) {
      console.error('Failed to log SMS failure:', logError)
    }

    throw error
  }
}
