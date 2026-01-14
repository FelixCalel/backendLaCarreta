import { Request, Response } from 'express';
import twilio from 'twilio';
import { prisma } from '../../data/postgres';
import { RecaptchaService } from '../../infrastructure/services/recaptcha.service';
export class SmsController {
  private client: twilio.Twilio;

  constructor() {
    this.client = twilio(
      process.env.TWILIO_ACCOUNT_SID!,
      process.env.TWILIO_AUTH_TOKEN!
    );
  }

  public sendSms = async (req: Request, res: Response): Promise<any> => {
    const { to, captchaToken } = req.body;
    if (!to) {
      return res.status(400).json({ message: 'Falta el número "to" en el body' });
    }

    if (captchaToken) {
      const recaptchaService = new RecaptchaService();
      const assessment = await recaptchaService.createAssessment(captchaToken, 'register');

      if (!assessment.valid) {
        return res.status(400).json({ message: "Verificación de seguridad fallida (Token inválido)." });
      }
      if ((assessment.score ?? 0) < 0.5) {
        return res.status(400).json({ message: "Verificación de seguridad fallida (Puntuación baja)." });
      }
    } else {
      return res.status(400).json({ message: "Verificación de seguridad requerida." });
    }

    try {
      const code = Math.floor(100000 + Math.random() * 900000).toString();

      const user = await prisma.usuario.findFirst({ where: { telefono: to } });
      if (!user) {
        return res.status(404).json({ message: "Usuario no encontrado con ese teléfono" });
      }

      await prisma.usuario.update({
        where: { id: user.id },
        data: {
          otpCode: code,
          otpExpiresAt: new Date(Date.now() + 10 * 60 * 1000)
        }
      });
      let domain = "app.lacarreta.com.gt";
      try {
        if (process.env.FRONTEND_URL) {
          const urlString = process.env.FRONTEND_URL || "http://app.lacarreta.com.gt";
          const url = new URL(urlString);
          domain = url.hostname;
        }
      } catch (e) {
        console.warn("Invalid FRONTEND_URL parsed in SmsController");
      }

      const body = `Tu código de verificación de La Carreta es: ${code}.\n\n@${domain} #${code}`;

      const messageOptions: any = {
        body: body,
        to: to
      };

      if (process.env.TWILIO_MESSAGING_SERVICE_SID) {
        messageOptions.messagingServiceSid = process.env.TWILIO_MESSAGING_SERVICE_SID;
      }

      if (process.env.TWILIO_SENDER_ID) {
        messageOptions.from = process.env.TWILIO_SENDER_ID;
      } else if (!process.env.TWILIO_MESSAGING_SERVICE_SID) {
        messageOptions.from = process.env.TWILIO_PHONE_NUMBER;
      }

      const message = await this.client.messages.create(messageOptions);
      res.status(200).json({ sid: message.sid, status: message.status });

    } catch (err: any) {
      console.error('Manual SMS Error:', err);
      return res.status(500).json({ message: err.message });
    }
  };

  public verifyCode = async (req: Request, res: Response): Promise<any> => {
    const { to, code } = req.body;
    if (!to || !code) {
      return res.status(400).json({ message: 'Faltan "to" o "code" en el body' });
    }

    try {
      const user = await prisma.usuario.findFirst({ where: { telefono: to } });
      if (!user) return res.status(400).json({ valid: false, message: "Usuario no encontrado" });

      if (user.otpCode === code && user.otpExpiresAt && user.otpExpiresAt > new Date()) {
        res.status(200).json({ valid: true, status: 'approved' });
      } else {
        res.status(200).json({ valid: false, status: 'failed' });
      }

    } catch (err: any) {
      console.error('Verify Manual Error:', err);
      return res.status(500).json({ message: err.message });
    }
  };
}
