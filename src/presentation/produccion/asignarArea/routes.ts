import { Router } from "express";
import { AsignarAreaController } from "./controller";
import { AsignarAreaDatasourceImpl } from "../../../infrastructure/datasource/produccion/asignarArea.datasource.impl";
import { AsignarAreaRepositoryImpl } from "../../../infrastructure/repositories/produccion/asignarArea.repository.impl";

export class AsignarAreaRoutes {
    static get routes(): Router {
        const router = Router();

        const datasource = new AsignarAreaDatasourceImpl();
        const repository = new AsignarAreaRepositoryImpl(datasource);
        const controller = new AsignarAreaController(repository);

        router.get('/:id_area', controller.getAllByAreaId);
        router.post('/', controller.create);
        router.post('/bulk', controller.bulkAssign);
        router.post('/bulk-remove', controller.bulkRemove);
        router.put('/:id', controller.update);

        return router;
    }
}