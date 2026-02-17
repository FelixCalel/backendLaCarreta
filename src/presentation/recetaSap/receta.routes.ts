import { Router } from 'express';
import { PedidoRecetaController } from './receta.controller';
import { AuthMiddleware } from '../middleware/auth.middleware';

class PedidoRecetaRoutes {
        static get routes(): Router {
                const router = Router();
                const controller = new PedidoRecetaController();

                router.post('/importar', [AuthMiddleware.validateJwt], controller.importarTodas);

                return router;
        }
}
export default PedidoRecetaRoutes;
