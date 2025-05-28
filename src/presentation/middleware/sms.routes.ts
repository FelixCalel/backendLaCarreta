// src/presentation/middleware/sms.routes.ts
import { Router } from 'express';
import { SmsController } from './sms.controller';

export class SmsRoutes {
  static get routes(): Router {
    const router = Router();
    const ctrl = new SmsController();

    router.post('/send', ctrl.sendSms);
    router.post('/verify', ctrl.verifyCode);

    return router;
  }
}
