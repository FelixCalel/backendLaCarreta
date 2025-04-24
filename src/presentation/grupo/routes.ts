import { Router } from "express";
import { GrupoController } from "./controller";

export class GrupoRoutes {
    static get routes(): Router {
        const router = Router();
        const controller = new GrupoController();

        router.get("/getAll", controller.getAllGrupo);
        router.get("/:id", controller.getGrupoById);

        return router;
    }
}