import { Router } from "express";
import { ComprasController } from "./compras.controller";
import { ComprasRepositoryImpl } from "../../infrastructure/repositories/compras.repository.impl";
import { ComprasDataSourceImpl } from "../../infrastructure/datasource/compras.datasource.impl";

export class ComprasRouter {
    static get routes(): Router {
        const router = Router();

        const datasource = new ComprasDataSourceImpl();
        const comprasRepository = new ComprasRepositoryImpl(datasource);
        const comprasController = new ComprasController(comprasRepository);

        router
            .post('/crear', comprasController.create)
            .get('/todas/:roleId', comprasController.getAll)
            .patch('/update/:id', comprasController.updateComprasById)
            .delete('/compras/:id', comprasController.deleteById)
            .patch('/compras/:id/estado', comprasController.updateEstadoComprasById)
            .post('/consolidar', comprasController.createConsolidation)
            .get('/consolidado', comprasController.getConsolidatedByFecha)
            .post('/proveedor/asignar', comprasController.asignarProveedor)
            .post('/proveedor/desasignar', comprasController.desasignarProveedor)
            .patch('/actualizar-fecha/:id', comprasController.updateFechaIngreso);


        return router;
    }
}
