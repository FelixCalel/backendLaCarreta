
// import nodemailer from 'nodemailer'
// import { envs } from '../../config/envs'


// interface SendMailOptions{
//     to: string;
//     subject: string;
//     htmlBody: string;
//     //tod: attachements:
// }

// //todo: Attachemnts


// export class EmailService {
//     private transporter = nodemailer.createTransport({
//         service: envs.MAILER_SERVICE,
//         auth: {
//             user:envs.MAILER_EMAIL,
//             pass: envs.MAILER_SERVICE_SECRET_KEY
//         }
// });

// async sendEmail(sendMailOptions: SendMailOptions):Promise<boolean>{

//     const {to,subject,htmlBody} = sendMailOptions;
//     try {
//         const sentInformation = await this.transporter.sendMail({
//             to: to,
//             subject: subject,
//             html: htmlBody
//         });
//         console.log(sentInformation)
//         return true
        
//     } catch (error) {
//         return false
//     }

// }


// }