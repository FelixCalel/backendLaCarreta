import { Router } from "express";
import { ComprasController } from "./compras.controller";
import { ComprasRepositoryImpl } from "../../infrastructure/repositories/compras.repository.impl";
import { ComprasDataSourceImpl } from "../../infrastructure/datasource/compras.datasource.impl";

export class ComprasRouter {
    static get routes(): Router {
        const router = Router();

        // Crear las dependencias necesarias
        const datasource = new ComprasDataSourceImpl();
        const comprasRepository = new ComprasRepositoryImpl(datasource);
        const comprasController = new ComprasController(comprasRepository);

        // Definir las rutas con sus respectivos controladores
        router
            .post('/crear', comprasController.create) // Crear una nueva compra
            .get('/todas', comprasController.getAll) // Obtener todas las compras
            .put('/compras/:id', comprasController.updateComprasById) // Actualizar una compra por ID
            .delete('/compras/:id', comprasController.deleteById) // Eliminar una compra por ID
            .patch('/compras/:id/estado', comprasController.updateEstadoComprasById); // Actualizar el estado de una compra por ID

        return router;
    }
}
