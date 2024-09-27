import { Router } from "express";
import { TipoEstadoDataSourceImpl } from "../../infrastructure/datasource/tipoEstado.datasource.impl";
import { TipoEstadoRepositoryImpl } from "../../infrastructure/repositories/tipoEstado.repository.impl";
import { TipoEstadoController } from "./tipoEstado.controller";

export class tipoEstadoRoute {
  static get routes(): Router {
    const router = Router();
    const datasource = new TipoEstadoDataSourceImpl();
    const tipoEstadoRepository = new TipoEstadoRepositoryImpl(datasource);
    const tipoEstadoController = new TipoEstadoController(tipoEstadoRepository);

    // Rutas CRUD para la entidad TipoEstado
    router.post('/create', tipoEstadoController.create); // Crear nuevo tipo de estado
    router.get('/todos', tipoEstadoController.getAll); // Obtener todos los tipos de estado
    router.put('/actualizar/:id', tipoEstadoController.updateTipoEstadoById); // Actualizar un tipo de estado por ID
    router.delete('/eliminar/:id', tipoEstadoController.deleteById); // Eliminar un tipo de estado por ID

    return router;
  }
}
