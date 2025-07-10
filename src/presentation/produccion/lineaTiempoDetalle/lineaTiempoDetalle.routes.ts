import { Router } from "express";
import { LineaTiempoDetalleController } from "./lineaTiempoDetalle.controller";
import { LineaTiempoDetalleDataSourceImpl } from "../../../infrastructure/datasource/produccion/lineaTiempoDetalle.datasource.impl";
import { LineaTiempoDetalleRepositoryImpl } from "../../../infrastructure/repositories/produccion/linea-tiempo-detalle.repository.impl";

export class LineaTiempoDetalleRoutes {
    static get routes(): Router {
        const router = Router();

        const datasource = new LineaTiempoDetalleDataSourceImpl();
        const repository = new LineaTiempoDetalleRepositoryImpl(datasource);
        const controller = new LineaTiempoDetalleController(repository);

        router.post("/avanzar", controller.avanzarDetalle);

        router.post("/avanzar-multiples", controller.avanzarDetalles);

        return router;
    }
}