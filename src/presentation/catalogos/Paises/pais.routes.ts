import { Router } from "express";
import { PaisController } from "./pais.controller";
import { PaisDataSourceImpl } from "../../../infrastructure/datasource/pais.datasource.impl";
import { PaisRepositoryImpl } from "../../../infrastructure/repositories/pais.repository.impl";
import { AuthMiddleware } from "../../middleware/auth.middleware";


export class paisRoute {

    static get routes(): Router {

        const router = Router();
        const datasource = new PaisDataSourceImpl()
        const permissionRepository = new PaisRepositoryImpl(datasource);
        const paisController = new PaisController(permissionRepository);

        // Para Crear un nuevo Pais
        router.post('/create', [AuthMiddleware.validateJwt], paisController.create)
        // Para obtener todos los paises
        router.get('/todos', paisController.getAll)
        // Para actualizar un Pais
        router.put('/actualizar/:id', [AuthMiddleware.validateJwt], paisController.updatePaisById)
        // Para Eliminar un Pais
        router.delete('/eliminar/:id', [AuthMiddleware.validateJwt], paisController.deleteById)
        // Para cambiar el estado activo o inactivo
        router.patch('/actualizar-estado/:id', [AuthMiddleware.validateJwt], paisController.updateEstadoPaisById)

        return router;

    }

}