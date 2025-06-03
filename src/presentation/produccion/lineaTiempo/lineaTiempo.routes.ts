import { Router } from "express";
import { LineaTiempoController } from "./lineaTiempo.controller";

export class LineaTiempoRoutes {
    static get routes(): Router {
        const router = Router();
        const controller = new LineaTiempoController();

        router.get("/get", controller.procesar);

        return router;
    }
}
