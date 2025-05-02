import { Router } from "express";
import { EmpresaDataSourceImpl } from "../../../infrastructure/datasource/empresa.datasource.impl";
import { EmpresaRepositoryImpl } from "../../../infrastructure/repositories/empresa.repository.impl";
import { EmpresaController } from "./empresa.controller";

export class EmpresaRoute {
  static get routes(): Router {
    const router = Router();
    const datasource = new EmpresaDataSourceImpl();
    const empresaRepository = new EmpresaRepositoryImpl(datasource);
    const empresaController = new EmpresaController(empresaRepository);

    router.post('/create', empresaController.create);
    router.get('/todos', empresaController.getAll);
    router.put('/actualizar/:id', empresaController.updateEmpresaById);
    router.delete('/eliminar/:id', empresaController.deleteById);
    router.patch('/actualizar-estado/:id', empresaController.updateEstadoEmpresaById)

    return router;
  }
}