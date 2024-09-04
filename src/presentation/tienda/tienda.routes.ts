import { Router } from "express";


export class tiendaRoute {
  static get routes(): Router {
    const router = Router();
    const datasource = new TiendaDataSourceImpl();
    const tiendaRepository = new TiendaRepositoryImpl(datasource);
    const tiendaController = new TiendaController(tiendaRepository);

    router.post('/create', tiendaController.create);
    router.get('/todos', tiendaController.getAll);
    router.put('/actualizar/:id', tiendaController.updateTiendaById);
    router.delete('/eliminar/:id', tiendaController.deleteById);
    router.patch('/actualizar-estado/:id', tiendaController.updateEstadoTiendaById)

    return router;
  }
}