import nodemailer, { Transporter } from 'nodemailer';
import { envs } from '../../config/envs';

export interface SendMailOptions {
  to: string | string[];
  subject: string;
  htmlBody: string;
  attachments?: Attachement[];
}

export interface Attachement {
  filename: string;
  path: string;
}

export class EmailService {
  private transporter: Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: envs.SMTP_HOST,
      port: envs.SMTP_PORT,
      secure: envs.SMTP_SECURE, // True para SSL, False para TLS
      auth: {
        user: envs.SMTP_USER,
        pass: envs.SMTP_PASS,
      },
    });
  }

  async sendEmail(options: SendMailOptions): Promise<boolean> {
    const { to, subject, htmlBody, attachments = [] } = options;

    try {
      const sentInformation = await this.transporter.sendMail({
        from: envs.SMTP_MAIL, // Dirección del remitente obtenida de las variables de entorno
        to: to,
        subject: subject,
        html: htmlBody,
        attachments: attachments,
      });

      console.log('Correo enviado:', sentInformation);
      return true;
    } catch (error) {
      console.error('Error al enviar correo:', error);
      return false;
    }
  }
}
