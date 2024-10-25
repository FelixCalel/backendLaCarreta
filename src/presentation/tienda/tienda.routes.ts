import { Router } from "express";
import { TiendaDataSourceImpl } from "../../infrastructure/datasource/tienda.datasource.iml";
import { TiendaController } from "./tienda.controller";
import { TiendaRepositoryImpl } from "../../infrastructure/repositories/tienda.repository.impl";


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
    router.patch('/actualizar-estado/:id', tiendaController.updateEstadoTiendaById);
    router.get('/by-ruta/:rutaId', tiendaController.getByRuta); // Nueva ruta para obtener tiendas por ruta
    router.get('/by-pais/:paisId', tiendaController.getByPais); 

    return router;
  }
}