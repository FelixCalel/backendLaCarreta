import { Router } from "express";
import { RutaController } from "./ruta.controller";
import { RutaDataSourceImpl } from "../../../infrastructure/datasource/ruta.datasource.impl";
import { RutaRepositoryImpl } from "../../../infrastructure/repositories/ruta.repository.impl";

export class rutaRoute {
  static get routes(): Router {
    const router = Router();
    const datasource = new RutaDataSourceImpl();
    const rutaRepository = new RutaRepositoryImpl(datasource);
    const rutaController = new RutaController(rutaRepository);

    // Rutas CRUD para la entidad Ruta
    router.post('/create', rutaController.create); // Crear nueva ruta
    router.get('/todos', rutaController.getAll); // Obtener todas las rutas
    router.put('/actualizar/:id', rutaController.updateRutaById); // Actualizar una ruta por ID
    router.delete('/eliminar/:id', rutaController.deleteById); // Eliminar una ruta por ID
    router.patch('/actualizar-estado/:id', rutaController.updateEstadoRutaById); // Actualizar el estado de una ruta por ID

    return router;
  }
}
