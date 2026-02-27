import { Router } from 'express';
import { UnidadMedidaController } from './controller';

export class UnidadMedidaRoutes {
    static get routes(): Router {
        const router = Router();
        const controller = new UnidadMedidaController();

        router.get('/', controller.getAll);

        return router;
    }
}
