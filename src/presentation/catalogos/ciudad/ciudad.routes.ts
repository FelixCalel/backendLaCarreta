import { Router } from "express";
import { CiudadController } from "./ciudad.controller";
import { CiudadRepositoryImpl } from "../../../infrastructure/repositories/ciudad.repository.impl";
import { CiudadDataSourceImpl } from "../../../infrastructure/datasource/ciudad.datasource.impl";


export class ciudadRoute{

    static get routes(): Router{

        const router = Router();
        const datasource = new CiudadDataSourceImpl ()
        const permissionRepository= new CiudadRepositoryImpl (datasource);
        const ciudadController = new CiudadController(permissionRepository);

        // Para Crear un nueva Ciudad
       router.post('/create',ciudadController.create)
        // Para obtener todos las ciudades
        router.get('/todos',ciudadController.getAll)
        // Para actualizar una ciudad
        router.put('/actualizar/:id',ciudadController.updateCiudadById)
        // Para Eliminar una ciudad
        router.delete('/eliminar/:id',ciudadController.deleteById)
        // Para cambiar el estado activo o inactivo
        router.patch('/actualizar-estado/:id', ciudadController.updateEstadoCiudadById)

        return router;
    
    }

}