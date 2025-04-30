import { Router } from "express";
import { AsignarAMController } from "./controller";
import { AsignarAMDatasourceImpl } from "../../infrastructure/datasource/asignarAM.datasource.impl";
import { AsignarAMRepositoryImpl } from "../../../infrastructure/repositories/produccion/asignarAM.repository.impl";  

export class AsignarAMRoutes {
    static get routes(): Router {
        const router = Router();

        const datasource = new AsignarAMDatasourceImpl();
        const repository = new AsignarAMRepositoryImpl(datasource);
        const controller = new AsignarAMController(repository);

        router.get('/', controller.getAll);
        router.get('/:id', controller.getById);
        router.post('/', controller.create);
        router.put('/:id', controller.update);

        return router;
    }
}