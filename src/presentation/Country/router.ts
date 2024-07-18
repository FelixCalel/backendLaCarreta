import { Router } from "express";
import { PaisesController } from "./controller";


export class PaisesRoutes{

    static get routes(): Router{

        const router = Router();
        const paisController = new PaisesController();

        // router.get('/',empresaController.getAll)
        // router.get('/:empresaId',empresaController.getId)
        // router.post('/crearEmpresa',empresaController.crear)
        // router.put('/update',empresaController.actualizar)
        router.post('/sp_ins_pais',paisController.insertarPaisSP)


        return router;
    }
}