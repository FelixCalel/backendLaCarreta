import nodemailer, { Transporter } from 'nodemailer';
import { envs } from '../../config/envs';
import * as path from 'path'; // Asegúrate de importar 'path'

export interface SendMailOptions {
  to: string | string[];
  subject: string;
  htmlBody: string;
  attachments?: Attachement[];
}

export interface Attachement {
  filename: string;
  path: string;
  cid?: string;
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
    try {
        const sentInformation = await this.transporter.sendMail({
            from: `"La Carreta - Popoyán S.A." <${envs.SMTP_MAIL}>`, 
            to: options.to,
            subject: options.subject,
            html: options.htmlBody,
            attachments: options.attachments, // Asegúrate de incluir los adjuntos
            headers: {
                'X-Priority': '1 (Highest)',
                'X-MSMail-Priority': 'High',
                'Importance': 'High',
            },
        });

        console.log('Correo enviado:', sentInformation);
        return true;
    } catch (error) {
        console.error('Error al enviar correo:', error);
        return false;
    }
  }
}