
import twilio from 'twilio'
import dotenv from 'dotenv'
import { prisma } from '../data/postgres'

dotenv.config()

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID!,
  process.env.TWILIO_AUTH_TOKEN!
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
      messagingServiceSid: process.env.TWILIO_MESSAGING_SERVICE_SID!,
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
