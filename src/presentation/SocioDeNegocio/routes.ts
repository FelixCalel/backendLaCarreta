import { Router } from "express";
import { SocioDeNegocioController } from "./controller";




export class SocioDeNegocioRoutes{

    static get routes(): Router{

        const router = Router();
        const socioDeNegocioController = new SocioDeNegocioController();

        router.get('/',socioDeNegocioController.getAll)
        router.get('/:socioId',socioDeNegocioController.getId)
        router.post('/crearSocio',socioDeNegocioController.crear)
        router.put('/update/:socioId',socioDeNegocioController.actualizar)


        return router;
    }


}