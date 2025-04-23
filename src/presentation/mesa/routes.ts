import { Router } from "express";
import { MesaController } from "./controller";

export class MesaRoutes {
    static get routes(): Router {
        const router = Router();
        const controller = new MesaController();

        router.post("/create", controller.createMesa);
        router.put("/:id", controller.updateMesa);
        router.get("/getAll", controller.getAllMesa);

        return router;
    }
}