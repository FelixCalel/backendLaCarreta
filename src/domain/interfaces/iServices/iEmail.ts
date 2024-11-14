export interface SendMailOptions {
    to: string | string[];
    subject: string;
    htmlBody: string;
    attachements?: Attachement[];
    from: string;
  }
  
  export interface Attachement {
    filename: string;
    path: string;
  }