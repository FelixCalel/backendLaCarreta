import { Router } from 'express';
import { ItemDatasourceImpl } from '../../../infrastructure/datasource/item.datasource.impl';
import { ItemRepositoryImpl } from '../../../infrastructure/repositories/item.repository.impl';
import { ItemController } from './item.controller';

export class ItemRouter {

  static get routes(): Router {

    const router = Router();
    const datasource = new ItemDatasourceImpl();
    const itemRepository = new ItemRepositoryImpl(datasource);
    const controller = new ItemController(itemRepository);

    router.get('/todos', controller.getAll);
    router.get('/metadata', controller.getItemsMetadata);
    router.put('/status/:id', controller.updateStatus);
    router.put('/deudor/:id', controller.updateDeudor);


    return router;
  }
}

export default ItemRouter;
