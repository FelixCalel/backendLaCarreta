import { Router } from 'express';
import { SmsController } from './sms.controller';

export class SmsRoutes {
  static get routes(): Router {
    const router = Router();
    const ctrl = new SmsController();

    // POST /sms/send
    router.post('/send', ctrl.sendSms);

    return router;
  }
}
