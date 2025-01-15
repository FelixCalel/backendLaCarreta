import { Router } from "express";
import { ProveedorController } from "./proveedor.controller";
import { ProveedorDataSourceImpl } from "../../infrastructure/datasource/proveedor.datasource.impl";
import { ProveedorRepositoryImpl } from "../../infrastructure/repositories/proveedores.repository.impl";


export class ProveedoresRoutes{

    static get routes(): Router{

        const router = Router();
        const datasourcePg = new ProveedorDataSourceImpl()
        const proveedorRepository = new ProveedorRepositoryImpl( datasourcePg )
        const proveedorController = new ProveedorController(proveedorRepository);

        router.get('/listar',proveedorController.listar)
        // router.get('/:id',proveedorController.getId)
        router.post('/crear',proveedorController.crear)
        router.put('/update',proveedorController.actualizar)
        router.delete('/eliminar/:id',proveedorController.eliminar)

        return router;
        
    }


}