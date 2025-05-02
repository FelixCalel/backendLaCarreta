import { Router } from "express";
import { GrupoController } from "./controller";
import { GrupoRepositoryImpl } from "../../../infrastructure/repositories/produccion/grupo.repository.impl";
import { GrupoDataSourceImpl } from "../../../infrastructure/datasource/produccion/grupo.datasource.impl";

export class GrupoRoutes {
    static get routes(): Router {
        const router = Router();
        
        const datasource = new GrupoDataSourceImpl();
        const repository = new GrupoRepositoryImpl(datasource);
        const controller = new GrupoController(repository);

        router.get('/', controller.getAllGrupo);

        return router;
    }
}