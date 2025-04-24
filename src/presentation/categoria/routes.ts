import { Router } from "express";
import { CategoriaController } from "./controller";

export class CategoriaRoutes {
    static get routes(): Router {
        const router = Router();
        const controller = new CategoriaController();

        router.get("/getAll", controller.getAllCategoria);
        router.get("/:id", controller.getCategoriaById);

        return router;
    }
}