import { Router } from "express";
import { PaisDataSourceImpl } from "../../infrastructure/datasource/pais.datasource.impl";
import { PaisRepositoryImpl } from "../../infrastructure/repositories/pais.repository.impl";
import { PaisController } from "../Paises/pais.controller";


export class paisRoute{

    static get routes(): Router{

        const router = Router();
        const datasource = new PaisDataSourceImpl ()
        const permissionRepository= new PaisRepositoryImpl (datasource);
        const ciudadController = new PaisController(permissionRepository);

        // Para Crear un nuevo Pais
       router.post('/create',ciudadController.create)
        // Para obtener todos los paises
        router.get('/todos',ciudadController.getAll)
        // Para actualizar un Pais
        router.put('/actualizar/:id',ciudadController.updatePaisById)
        // Para Eliminar un Pais
        router.delete('/eliminar/:id',ciudadController.deleteById)
        // Para cambiar el estado activo o inactivo
        router.patch('/actualizar-estado/:id', ciudadController.updateEstadoPaisById)

        return router;
    
    }

}