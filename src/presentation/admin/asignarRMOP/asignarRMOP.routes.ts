import { Router } from "express";
import { AsignarRMOPController } from "./asignarRMOP.controller";
import { AsignarRMOPRepositoryImpl } from "../../../infrastructure/repositories/asignarRMOP.repository.impl";
import { AsignarRMOPDataSourceImpl } from "../../../infrastructure/datasource/asignarRMOP.datasource.impl";


export class AsignarRMOPRoutes{

    static get routes(): Router{

        const router = Router();
        const datasourcePg = new  AsignarRMOPDataSourceImpl()
        const asignarRMOMRepository = new AsignarRMOPRepositoryImpl( datasourcePg )
        const asignarRMOPController = new AsignarRMOPController(asignarRMOMRepository);

        router.get('/',asignarRMOPController.listar)
        router.get('/:id',asignarRMOPController.getId)
        router.post('/crear',asignarRMOPController.crear)
        router.put('/update',asignarRMOPController.actualizar)
        router.get('/modulosPermisos/:id',asignarRMOPController.listarmodulosId)
        router.get('/validarUsuario/:id/:ruta', asignarRMOPController.validarUsuarioRuta);
        router.get('/metadata',asignarRMOPController.getAsignacionRMOPMetadata)
        router.delete('/eliminar/:id', asignarRMOPController.eliminar);

        return router;
    }


}