import { Request, Response } from 'express';
import Twilio from 'twilio';

const client = Twilio(
  process.env.TWILIO_ACCOUNT_SID!,
  process.env.TWILIO_AUTH_TOKEN!
);

export class SmsController {
  public async sendSms(req: Request, res: Response) {
    const { to, body } = req.body;
    if (!to || !body) {
      return res.status(400).json({ message: 'Faltan "to" o "body" en el JSON' });
    }

    try {
      const msg = await client.messages.create({
        to,
        from: process.env.TWILIO_PHONE_NUMBER!,
        body,
      });
      return res.status(200).json({ sid: msg.sid, status: msg.status });
    } catch (err: any) {
      console.error('Twilio Error:', err);
      return res.status(500).json({ message: err.message });
    }
  }
}
