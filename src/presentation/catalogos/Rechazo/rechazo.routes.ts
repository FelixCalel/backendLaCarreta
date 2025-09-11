
import { Router } from 'express';
import { RechazoController } from './rechazo.controller';
import { RechazoDataSourceImpl } from '../../../infrastructure/datasource/rechazo.datasource.impl';
import { RechazoRepositoryImpl } from '../../../infrastructure/repositories/rechazo.repository.impl';

export class RechazoRoutes {
    static get routes(): Router {
        const router = Router();

        const ds = new RechazoDataSourceImpl();
        const repo = new RechazoRepositoryImpl(ds);
        const controller = new RechazoController(repo);

        router.get('/', controller.getAll);
        router.get('/:id', controller.getById);
        router.post('/', controller.create);
        router.put('/:id', controller.update);

        return router;
    }
}
