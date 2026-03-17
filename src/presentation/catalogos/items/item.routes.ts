import { Router } from "express";
import { ItemDatasourceImpl } from "../../../infrastructure/datasource/item.datasource.impl";
import { ItemRepositoryImpl } from "../../../infrastructure/repositories/item.repository.impl";
import { ItemController } from "./item.controller";

export class ItemRouter {
  static get routes(): Router {
    const router = Router();
    const datasource = new ItemDatasourceImpl();
    const itemRepository = new ItemRepositoryImpl(datasource);
    const controller = new ItemController(itemRepository);

    router.get("/todos", controller.getAll);
    router.get("/activos/deudor/:deudorId", controller.getActivosByDeudor);
    router.get("/clasificaciones", controller.getClassificaciones);
    router.get("/metadata", controller.getItemsMetadata);
    router.put("/status/:id", controller.updateStatus);

    router.put("/deudores/:id", controller.setDeudores);
    router.post("/deudores/:id", controller.addDeudores);
    router.delete("/deudores/:id", controller.removeDeudores);

    return router;
  }
}

export default ItemRouter;
0;
