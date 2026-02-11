import { Router } from 'express';
import { PedidoRecetaDatasourceImpl } from '../../../infrastructure/datasource/produccion/pedido-receta.datasource.impl';
import { PedidoRecetaRepositoryImpl } from '../../../infrastructure/repositories/produccion/pedido-receta.repository.impl';
import { PedidoRecetaController } from './pedido-produccion.controller';

export class PedidoRecetaRouter {
    static get routes(): Router {
        const router = Router();

        const datasource = new PedidoRecetaDatasourceImpl();
        const repository = new PedidoRecetaRepositoryImpl(datasource);
        const controller = new PedidoRecetaController(repository);

        router.get('/pedido/:pedidoId', controller.getByPedido);
        router.put('/:id', controller.updateById);
        router.post('/', controller.create);

        return router;
    }
}
export default PedidoRecetaRouter;
