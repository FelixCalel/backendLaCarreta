import { Router } from "express";

import { ModuloController } from "./modulos.controller";
import { ModuloDataSourceImpl } from "../../../infrastructure/datasource/modulo.datasource.impl";
import { ModuloRepositoryImpl } from "../../../infrastructure/repositories/modulo.repository.impl";

export class ModuloRoutes {

    static get routes(): Router {

        const router = Router();
        const datasourcePg = new ModuloDataSourceImpl()
        const localidadRepository = new ModuloRepositoryImpl(datasourcePg)
        const moduloController = new ModuloController(localidadRepository);

        router.get('/', moduloController.listar)
        router.get('/:id', moduloController.getId)
        router.post('/crear', moduloController.crear)
        router.put('/update', moduloController.actualizar)
        router.get('/metadata', moduloController.getModuloMetadata)
        router.delete('/eliminar/:id', moduloController.eliminar);

        return router;
    }
}