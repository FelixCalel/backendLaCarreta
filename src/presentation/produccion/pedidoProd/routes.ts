import { Router } from 'express';
import { PedidoProduccionController } from './controller';
import { PedidoPDataSourceImpl } from '../../../infrastructure/datasource/produccion/pedidoProd.datasource.impl';
import { PedidoPRepositoryImpl } from '../../../infrastructure/repositories/produccion/pedidoProd.repository.impl';
import { AuthMiddleware } from '../../middleware/auth.middleware';

export class PedidoProduccionRoutes {
  static get routes(): Router {
    const router = Router();

    const datasource = new PedidoPDataSourceImpl();
    const repository = new PedidoPRepositoryImpl(datasource);
    const controller = new PedidoProduccionController(repository);

    router.get("/metadata", [AuthMiddleware.validateJwt], controller.getPedidoProductionMetada);
    router.get("/", [AuthMiddleware.validateJwt], controller.getAllPedidos);
    router.get("/agrupados", [AuthMiddleware.validateJwt], controller.getAllPedidosAgrupados);
    router.get("/sin-asignar", [AuthMiddleware.validateJwt], controller.getUnassignedOrders);
    router.get("/:id", [AuthMiddleware.validateJwt], controller.getPedidoById);
    router.get("/:id/detalles", [AuthMiddleware.validateJwt], controller.getDetallesYProduccion);
    router.put("/multiple", [AuthMiddleware.validateJwt], controller.updateMultiplePedidos);
    router.put("/:id", [AuthMiddleware.validateJwt], controller.updatePedido);
    router.get("/:id/rechazo", [AuthMiddleware.validateJwt], controller.getRechazoByPedidoId);

    return router;
  }
}


