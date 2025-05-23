import { Router } from "express";
import { PermisoController } from "./permisos.controller";
import { PermisoDataSourceImpl } from "../../../infrastructure/datasource/permiso.datasource.impl";
import { PermisoRepositoryImpl } from "../../../infrastructure/repositories/permiso.repository.impl";



export class PermisoRoutes{

    static get routes(): Router{

        const router = Router();
        const datasourcePg = new PermisoDataSourceImpl()
        const permisoRepository = new PermisoRepositoryImpl(datasourcePg)
        const permisoController = new PermisoController(permisoRepository);

        router.get('/',permisoController.listar)
        router.get('/:id',permisoController.getId)
        router.post('/crear',permisoController.crear)
        router.put('/update',permisoController.actualizar)
        router.get('/metadata',permisoController.getPermisoMetadata)


        return router;
    }


}