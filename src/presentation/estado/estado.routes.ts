import { Router } from "express";
import { EstadoController } from "./estado.controller";
import { EstadoRepositoryImpl } from "../../infrastructure/repositories/estado.repository.impl";
import { EstadoDataSourceImpl } from "../../infrastructure/datasource/estado.datasource.impls";

export class EstadoRoute {
  static get routes(): Router {
    const router = Router();
    const datasource = new EstadoDataSourceImpl();
    const estadoRepository = new EstadoRepositoryImpl(datasource);
    const estadoController = new EstadoController(estadoRepository);

    router.post('/create', estadoController.create);
    router.get('/todos', estadoController.getAll);
    router.put('/actualizar/:id', estadoController.updateById);
    router.delete('/eliminar/:id', estadoController.deleteById);

    return router;
  }
}
