import { Router } from "express";
import { TipoEstadoDataSourceImpl } from "../../../infrastructure/datasource/tipoEstado.datasource.impl";
import { TipoEstadoRepositoryImpl } from "../../../infrastructure/repositories/tipoEstado.repository.impl";
import { TipoEstadoController } from "./tipoEstado.controller";

export class tipoEstadoRoute {
  static get routes(): Router {
    const router = Router();
    const datasource = new TipoEstadoDataSourceImpl();
    const tipoEstadoRepository = new TipoEstadoRepositoryImpl(datasource);
    const tipoEstadoController = new TipoEstadoController(tipoEstadoRepository);

    router.post('/create', tipoEstadoController.create);
    router.get('/todos', tipoEstadoController.getAll);
    router.put('/actualizar/:id', tipoEstadoController.updateTipoEstadoById);
    router.delete('/eliminar/:id', tipoEstadoController.deleteById);

    return router;
  }
}
