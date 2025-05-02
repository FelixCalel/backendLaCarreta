import { Router } from "express";
import { RoleController } from "./role.controller";
import { RoleDataSourceImpl } from "../../../infrastructure/datasource/role.datasource.impl";
import { RoleRepositoryImpl } from "../../../infrastructure/repositories/role.repository.impl";



export class RoleRoutes{

    static get routes(): Router{

        const router = Router();
        const datasourcePg = new RoleDataSourceImpl()
        const roleRepository = new RoleRepositoryImpl( datasourcePg )
        const roleController = new RoleController(roleRepository);

        router.get('/listar',roleController.listar)
        router.get('/:id',roleController.getId)
        router.post('/crear',roleController.crear)
        router.put('/update',roleController.actualizar)
        router.get('/metadata',roleController.getRoleMetadata)
        router.delete('/eliminar/:id',roleController.eliminar)



        return router;
    }


}