import { Router } from 'express';
import { ItemDataSourceImpl } from '../../../infrastructure/datasource/item.datasource.impl';
import { ItemRepositoryImpl } from '../../../infrastructure/repositories/item.repository.impl';
import { ItemController } from './item.controller';

export class ItemRouter {

  static get routes(): Router {

    const router = Router();
    const datasource = new ItemDataSourceImpl();
    const itemRepository = new ItemRepositoryImpl(datasource);
    const controller = new ItemController(itemRepository);

    router.get('/todos', controller.getAll);
    router.get('/metadata', controller.getItemsMetadata);

    return router;
  }
}

export default ItemRouter;
