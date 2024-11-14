import { Transporter, createTransport } from 'nodemailer'
import { SendMailOptions } from '../../domain/interfaces/iServices/iEmail';


export class EmailService{
    
    private transporter: Transporter;
    
    constructor(
        // mailerService: string,
        // mailerEmail: string,
        // senderEmailKey: string,
        public readonly mailerHost: string,
        public readonly mailerPort: number,
        public readonly mailerUser: string,
        public readonly mailerPass: string,
        private readonly postToProvider: boolean
    ){
        this.transporter = createTransport({
            // service: mailerService,
            host: mailerHost,
            port: mailerPort,
            secure: false,
            auth:{
                user: mailerUser,
                pass: mailerPass
            }
        })
    }

    async sendEmail(options: SendMailOptions): Promise<boolean| any> {

        const { to, subject, htmlBody, attachements = [], from } = options;

        try {

            if( !this.postToProvider  ) return true;
      
            const sentInformation = await this.transporter.sendMail({
              from: from,
              to: to,
              subject: subject,
              html: htmlBody,
              attachments: attachements,
             
            });
      
            console.log("Message sent: " + sentInformation );
      
            return true;
          } catch ( error ) {
            return false;
          }

    }

}