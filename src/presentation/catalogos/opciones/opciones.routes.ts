import { Router } from "express";

import { OpcionController } from "./opciones.controller";
import { OpcionDataSourceImpl } from "../../../infrastructure/datasource/opcion.datasource.impl";
import { OpcionRepositoryImpl } from "../../../infrastructure/repositories/opcion.repository.impl";


export class OpcionRoutes{

    static get routes(): Router{

        const router = Router();
        const datasourcePg = new OpcionDataSourceImpl()
        const opcionRepository = new OpcionRepositoryImpl( datasourcePg )
        const opcionController = new OpcionController(opcionRepository);

        router.get('/',opcionController.listar)
        router.get('/:id',opcionController.getId)
        router.post('/crear',opcionController.crear)
        router.put('/update',opcionController.actualizar)
        router.get('/metadata',opcionController.getOpcionMetadata)
        router.delete('/eliminar/:id',opcionController.eliminar)



        return router;
    }


}