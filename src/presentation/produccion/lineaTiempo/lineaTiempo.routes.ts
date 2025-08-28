import { Router } from "express";
import { LineaTiempoRepositoryImpl } from "../../../infrastructure/repositories/produccion/linea-tiempo.repository.impl";
import { LineaTiempoDataSourceImpl } from "../../../infrastructure/datasource/produccion/linea-tiempo.datasource.impl";
import { LineaTiempoController } from "./lineaTiempo.controller";

export class LineaTiempoRoutes {
    static get routes(): Router {
        const router = Router();

        const datasource = new LineaTiempoDataSourceImpl();
        const repository = new LineaTiempoRepositoryImpl(datasource);
        const controller = new LineaTiempoController(repository);

        router.post("/procesar-estado5", controller.procesarPedidos);
        router.post("/avanzar-etapa", controller.avanzarEtapa);

        return router;
    }
}

