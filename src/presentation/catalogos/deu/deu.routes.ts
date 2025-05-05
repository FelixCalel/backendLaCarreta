import { Router } from 'express';
import { DeuController } from './deu.controller';
import { DeuRepositoryImpl } from '../../../infrastructure/repositories/deu.repository.impl';
import { DeusDataSourceImpl } from '../../../infrastructure/datasource/deu.datasource.impl';

export class DeuRouter {
  
  static get routes(): Router {

    const router = Router();
    const datasource = new DeusDataSourceImpl();
    const permissionRepository = new DeuRepositoryImpl(datasource);
    const controller = new DeuController(permissionRepository);

    //*Rutas para poder utilizar las apis*//
    // Crear Deu
    router.post('/crear',controller.create);
    // Obtener todos los Deu
    router.get('/todos',controller.getAll);
    // Obtener Deu por ID
    router.get('/id/:id',controller.findById);
    // Eliminar Deu
    router.delete('/eliminar/:id',controller.deleteDeuById);
    // Actualizar Deu
    router.put('/actualizar/:id',controller.updateDeuById);
    // Obtener todos los Deu activos
    router.get('/activos',controller.getAllActives);
    // Obtener los Deus Inactivos
    router.get('/inactivos',controller.getAllInactive);
    // Obtener Deu por Nombre o Correlativo
    router.get('/buscar', controller.findByCorrelativoOrNombre); 

    return router;
  }
}

export default DeuRouter;