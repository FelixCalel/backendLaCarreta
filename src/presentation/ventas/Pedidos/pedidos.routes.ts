import { Router } from "express";
import { PedidosController } from "./pedidos.controller";
import { PedidosRepositoryImpl } from "../../../infrastructure/repositories/pedidos.repository.impl";
import { PedidosDataSourceImpl } from "../../../infrastructure/datasource/pedidos.datasources.impls";

export class PedidosRoute {
    static get routes(): Router {

        const router = Router();
        const datasource = new PedidosDataSourceImpl();
        const permissionRepository = new PedidosRepositoryImpl(datasource);
        const pedidosController = new PedidosController(permissionRepository);

        // Para Crear un nuevo Pedido
        router.post('/create', pedidosController.create);
        // Para obtener todos los pedidos
        router.get('/todos', pedidosController.getAll);
        // Para Eliminar un Pedido
        router.delete('/eliminar/:id', pedidosController.deleteById);
        // Para cambiar el estado activo o inactivo de un Pedido
        router.patch('/actualizar-estado/:id', pedidosController.updateEstadoPedidosById);
        // Para actualizar la fecha de orden de un Pedido
        router.patch('/actualizar-fecha/:id', pedidosController.updateFechaOrden);
        router.patch('/actualizar-activacion/:id', pedidosController.updateActivacionById);
        // Para obtener pedidos por estado
        router.get('/estado/:estadoId', pedidosController.getByEstadoId);
        // Para obtener historial filtrado por usuario
        router.get('/historial/filtros/:userId', pedidosController.getFilters);
        router.get('/historial/:userId', pedidosController.getHistory);

        return router;
    }
}
