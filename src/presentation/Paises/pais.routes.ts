import { Router } from "express";
import { PaisController } from "./pais.controller";
import { PaisDataSourceImpl } from "../../infrastructure/datasource/pais.datasource.impl";
import { PaisRepositoryImpl } from "../../infrastructure/repositories/pais.repository.impl";


export class paisRoute{

    static get routes(): Router{

        const router = Router();
        const datasource = new PaisDataSourceImpl ()
        const permissionRepository= new PaisRepositoryImpl (datasource);
        const paisController = new PaisController(permissionRepository);

        // Para Crear un nuevo Pais
       router.post('/create',paisController.create)
        // Para obtener todos los paises
        router.get('/todos',paisController.getAll)
        // Para actualizar un Pais
        router.put('/update/:id',paisController.updatePaisById)
        return router;
        //TODO:CREAR API PARA ELIMINAR PAIS...
    
    }

}