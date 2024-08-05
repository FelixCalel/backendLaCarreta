import { Transporter, createTransport } from 'nodemailer';
import { SendMailOptions } from '../../ts';

export class EmailService {
  private transporter: Transporter;

  constructor(
    public readonly mailerHost: string,
    public readonly mailerPort: number,
    public readonly mailerUser: string,
    public readonly mailerPass: string,
    private readonly postToProvider: boolean
  ) {
    this.transporter = createTransport({
      host: mailerHost,
      port: mailerPort,
      secure: false, // true for 465, false for other ports
      auth: {
        user: mailerUser,
        pass: mailerPass
      }
    });
  }

  async sendEmail(options: SendMailOptions): Promise<boolean | any> {
    const { to, subject, htmlBody, attachments = [], from } = options;

    try {
      if (!this.postToProvider) return true;

      const sentInformation = await this.transporter.sendMail({
        from: from,
        to: to,
        subject: subject,
        html: htmlBody,
        attachments: attachments,
      });

      console.log("Message sent: " + sentInformation);
      return true;
    } catch (error) {
      console.error("Error sending email: ", error);
      return false;
    }
  }
}
