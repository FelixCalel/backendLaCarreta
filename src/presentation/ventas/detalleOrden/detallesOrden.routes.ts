import { Router } from "express";
import { DetalleOrdenDataSourceImpl } from "../../../infrastructure/datasource/detalleOrden.datasource.impl";
import { DetalleOrdenRepositoryImpl } from "../../../infrastructure/repositories/detalleOrden.repository.impl";
import { DetalleOrdenController } from "./detalleOrden.controller";
import { AuthMiddleware } from "../../middleware/auth.middleware";

export class DetalleOrdenRoute {
  static get routes(): Router {
    const router = Router();
    const datasource = new DetalleOrdenDataSourceImpl();
    const detalleOrdenRepository = new DetalleOrdenRepositoryImpl(datasource);
    const detalleOrdenController = new DetalleOrdenController(detalleOrdenRepository);

    // Proteger todas las rutas bajo este módulo con JWT válido para habilitar refresh automático en el front
    router.use(AuthMiddleware.validateJwt);

    // Rutas para las operaciones CRUD de DetalleOrden (todas requieren autenticación)
    router.post('/create', detalleOrdenController.create);
    router.get('/todos', detalleOrdenController.getAll);
    router.delete('/eliminar/:id', detalleOrdenController.deleteById);
    router.get('/listar/:pedidoId', detalleOrdenController.getByPedidoId);
    router.get('/pedidosComunes/:deudorId/:pedidoId/:tiendaId', detalleOrdenController.getCommonProducts);
    router.put('/actualizar/:pedidoId/:id', detalleOrdenController.updateById);
    router.get('/proveedores', detalleOrdenController.getProveedores);
    router.post('/copiar-ultimo', detalleOrdenController.copyLastPedidoDetails);
    router.get('/todos/:roleId', detalleOrdenController.getAllByRoleId)

    return router;
  }
}
