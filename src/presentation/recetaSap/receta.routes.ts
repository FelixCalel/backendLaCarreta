import { Router } from 'express';
import { PedidoRecetaController } from './receta.controller';

class PedidoRecetaRoutes {
    static get routes(): Router {
        const router = Router();
        const controller = new PedidoRecetaController();

        //router.post('/importarRecetas', controller.importarTodas);
        //router.post('/registrarRecetas/:pedidoProduccionId', controller.obtenerRecetaSAP);

        return router;
    }
}
export default PedidoRecetaRoutes;
