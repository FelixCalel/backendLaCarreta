import { Router } from 'express';
import { PedidoRecetaController } from './receta.controller';

class PedidoRecetaRoutes {
    static get routes(): Router {
        const router = Router();
        const controller = new PedidoRecetaController();

        //router.post('/registrarRecetas', controller.obtenerRecetaSAP);

        return router;
    }
}
export default PedidoRecetaRoutes;
