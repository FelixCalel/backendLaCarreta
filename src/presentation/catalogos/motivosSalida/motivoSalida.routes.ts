import { Router } from 'express';
import { MotivosSalidaController } from './motivoSalida.controller';

export class MotivoSalidaRoutes {
    static get routes(): Router {
        const router = Router();
        const controller = new MotivosSalidaController();

        router.get('/', controller.getMotivos);

        return router;
    }
}
