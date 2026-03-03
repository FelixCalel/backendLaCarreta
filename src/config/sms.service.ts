
import twilio from 'twilio'
import { envs } from './envs'
import { prisma } from '../data/postgres'

const client = twilio(
  envs.TWILIO_ACCOUNT_SID,
  envs.TWILIO_AUTH_TOKEN,
  {
    httpClient: new twilio.RequestClient({
      timeout: 50000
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
  try {
    const message = await client.messages.create({
      to,
      body,
      messagingServiceSid: envs.TWILIO_MESSAGING_SERVICE_SID,
    })

    await prisma.smsAudit.create({
      data: {
        to,
        body,
        sid: message.sid,
        status: message.status,
        context: context.toUpperCase(),
        usuarioId: userId,
        ip: options?.ip,
        userAgent: options?.userAgent,
      }
    })

    return message
  } catch (error) {
    console.error('Error sending SMS:', error)

    try {
      await prisma.smsAudit.create({
        data: {
          to,
          body,
          status: 'FAILED',
          context: context.toUpperCase(),
          usuarioId: userId,
          ip: options?.ip,
          userAgent: options?.userAgent,
          metadata: { error: (error as any).message }
        }
      })
    } catch (logError) {
      console.error('Failed to log SMS failure:', logError)
    }

    throw error
  }
}
