import { Router } from "express";
import { QaPedidoDataSourceImpl } from "../../infrastructure/datasource/qa.datasource.impl";
import { QaPedidoRepositoryImpl } from "../../infrastructure/repositories/qa.repository.impl";
import { QaPedidoController } from "./QA.controller";

export class QaPedidoRoutes {
    static get routes(): Router {
        const router = Router();

        const ds = new QaPedidoDataSourceImpl();
        const repo = new QaPedidoRepositoryImpl(ds);
        const controller = new QaPedidoController(repo);

        router.get("/agrupados", controller.getAllGrouped);
        router.get("/", controller.getAll);
        router.get("/all/:id", controller.getById);
        router.post("/", controller.create);
        router.put("/:id", controller.update);
        router.delete("/:id", controller.remove);

        // Auto-seed desde Producción (estadoSAP = true)
        router.post("/auto", controller.seedFromSAP);
        router.post("/auto/:produccionId", controller.seedFromSAP);

        return router;
    }
}
