import { Router } from "express";
import { AsignarAMController } from "./controller";
import { AsignarAMDatasourceImpl } from "../../../infrastructure/datasource/produccion/asignarAM.datasource.impl";
import { AsignarAMRepositoryImpl } from "../../../infrastructure/repositories/produccion/asignarAM.repository.impl";  

export class AsignarAMRoutes {
    static get routes(): Router {
        const router = Router();

        const datasource = new AsignarAMDatasourceImpl();
        const repository = new AsignarAMRepositoryImpl(datasource);
        const controller = new AsignarAMController(repository);

        router.get('/area/:id_area', controller.getAllByArea);
        router.post('/', controller.create);
        router.put('/:id', controller.update);
        router.put('/desasignar/:id', controller.desasignar);
        router.get('/mesa-existe/:id_mesa', controller.verificarMesa);
        return router;
    }
}