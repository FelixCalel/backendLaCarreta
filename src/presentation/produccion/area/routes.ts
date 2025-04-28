import { Router } from "express";
import { AreaController } from "./controller";
import { AreaDatasourceImpl } from "../../../infrastructure/datasource/produccion/area.datasource.impl";
import { AreaRepositoryImpl } from "../../../infrastructure/repositories/produccion/area.repository.impl";

export class AreaRoutes {
    static get routes(): Router {
        const router = Router();

        const datasource = new AreaDatasourceImpl();
        const repository = new AreaRepositoryImpl(datasource);
        const controller = new AreaController(repository);

        router.get('/', controller.getAll);
        router.get('/:id', controller.getById);
        router.post('/', controller.create);
        router.put('/:id', controller.update);

        return router;
    }
}