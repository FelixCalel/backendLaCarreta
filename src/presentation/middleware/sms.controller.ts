import { Request, Response } from 'express';
import Twilio from 'twilio';

export class SmsController {
  private client: Twilio.Twilio;
  private serviceSid: string;

  constructor() {
    this.client = Twilio(
      process.env.TWILIO_ACCOUNT_SID!,
      process.env.TWILIO_AUTH_TOKEN!
    );
    this.serviceSid = process.env.TWILIO_VERIFY_SERVICE_SID!;
  }

  public sendSms = async (req: Request, res: Response) => {
    const { to } = req.body;
    if (!to) {
      return res.status(400).json({ message: 'Falta el número "to" en el body' });
    }

    try {
      const verification = await this.client.verify
        .v2.services(this.serviceSid)
        .verifications.create({ to, channel: 'sms' });

      return res
        .status(200)
        .json({ sid: verification.sid, status: verification.status });
    } catch (err: any) {
      console.error('Twilio Verify Error (sendSms):', err);
      return res.status(500).json({ message: err.message });
    }
  };


  public verifyCode = async (req: Request, res: Response) => {
    const { to, code } = req.body;
    if (!to || !code) {
      return res.status(400).json({ message: 'Faltan "to" o "code" en el body' });
    }

    try {
      const check = await this.client.verify
        .v2.services(this.serviceSid)
        .verificationChecks.create({ to, code });

      return res.status(200).json({
        valid: check.status === 'approved',
        status: check.status
      });
    } catch (err: any) {
      console.error('Twilio Verify Check Error (verifyCode):', err);
      return res.status(500).json({ message: err.message });
    }
  };
}
