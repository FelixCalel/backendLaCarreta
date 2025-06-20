import { Router } from 'express';
import { PedidoProduccionController } from './controller';
import { PedidoPDataSourceImpl } from '../../../infrastructure/datasource/produccion/pedidoProd.datasource.impl';
import { PedidoPRepositoryImpl } from '../../../infrastructure/repositories/produccion/pedidoProd.repository.impl';

export class PedidoProduccionRoutes {
  static get routes(): Router {
    const router = Router();

    const datasource = new PedidoPDataSourceImpl();
    const repository = new PedidoPRepositoryImpl(datasource);
    const controller = new PedidoProduccionController(repository);

    router.get("/", controller.getAllPedidos);
    router.get("/:id", controller.getPedidoById);
    router.get("/:id/detalles", controller.getDetallesYProduccion);
    router.put("/:id", controller.updatePedido);
    router.get("/metadata", controller.getPedidoProductionMetada);

    return router;
  }
}


