import { Router } from "express";
import { CategoriaController } from "./controller";
import { CategoriaRepositoryImpl } from "../../../infrastructure/repositories/produccion/categoria.repository.impl";
import { CategoriaDataSourceImpl } from "../../../infrastructure/datasource/produccion/categoria.datasource.impl";

export class CategoriaRoutes {
    static get routes(): Router {
        const router = Router();
        
        const datasource = new CategoriaDataSourceImpl();
        const repository = new CategoriaRepositoryImpl(datasource);
        const controller = new CategoriaController(repository);

        router.get('/', controller.getAllCategoria);

        return router;
    }
}