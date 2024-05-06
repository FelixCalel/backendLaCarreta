

import { Router } from "express";
import { BancoController } from "./controller";




export class BancosRoutes{

    static get routes(): Router{

        const router = Router();
        const bancosController = new BancoController();
        // router.get('/',empresaController.getAll)
        // router.get('/:empresaId',empresaController.getId)
        // router.post('/crearEmpresa',empresaController.crear)
        // router.put('/update',empresaController.actualizar)
        router.post('/sp_ins_banco',bancosController.insertarBancoSP)


        return router;
    }
}