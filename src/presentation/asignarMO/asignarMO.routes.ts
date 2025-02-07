import { Router } from "express";
import { AsignarMOController } from "./asignarMO.controller";
import { AsignarMODataSourceImpl } from "../../infrastructure/datasource/asignarMO.datasource.impl";
import { AsignarMORepositoryImpl } from "../../infrastructure/repositories/asignarMO.repository.impl";



export class AsignarMORoutes {

    static get routes(): Router {

        const router = Router();
        const datasourcePg = new AsignarMODataSourceImpl()
        const asignarMORepository = new AsignarMORepositoryImpl(datasourcePg)
        const asignarMOController = new AsignarMOController(asignarMORepository);

        router.get('/', asignarMOController.listar)

        router.get('/:id', asignarMOController.getId)

        router.post('/crear', asignarMOController.crear)
        
        router.put('/update', asignarMOController.actualizar)

        return router;
    }


}