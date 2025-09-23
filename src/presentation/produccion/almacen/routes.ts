import { Router } from 'express';
import { AlmacenController } from './controller';
import { AlmacenDatasourceImpl } from '../../../infrastructure/datasource/produccion/almacen.datasource.impl';
import { AlmacenRepositoryImpl } from '../../../infrastructure/repositories/produccion/almacen.repository.impl';

export class AlmacenRoutes {
    static get routes(): Router {
        const router = Router();

        const datasource = new AlmacenDatasourceImpl();
        const repository = new AlmacenRepositoryImpl(datasource);
        const controller = new AlmacenController(repository);

        router.get('/', controller.getAll);

        return router;
    }
}
