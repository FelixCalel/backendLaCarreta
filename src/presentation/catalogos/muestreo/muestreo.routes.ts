import { Router } from 'express';
import { MuestreoController } from './muestreo.controller';
import { MuestreoDataSourceImpl } from '../../../infrastructure/datasource/muestreo.datasource.impl';
import { MuestreoRepositoryImpl } from '../../../infrastructure/repositories/muestreo.repository.impl';

export class MuestreoRoutes {
    static get routes(): Router {
        const router = Router();

        const ds = new MuestreoDataSourceImpl();
        const repo = new MuestreoRepositoryImpl(ds);
        const controller = new MuestreoController(repo);

        router.get('/', controller.getAll);
        router.get('/:id', controller.getById);
        router.post('/', controller.create);
        router.put('/:id', controller.update);

        return router;
    }
}
