import { Router } from "express";
import { SocioDeNegocioController } from "./controller";
import { SocioDataSourceImpl } from "../../infrastructure/datasource/socio.datasource.impl";
import { SocioRepositoryImpl } from "../../infrastructure/repositories/socio.repository.impl";
import { SPController } from "./sp.controller";




export class SocioDeNegocioRoutes{

    static get routes(): Router{

        const router = Router();
        const datasourcePg = new SocioDataSourceImpl()
        const socioRepository = new SocioRepositoryImpl( datasourcePg )
        const socioDeNegocioController = new SocioDeNegocioController(socioRepository);
        const spSociosController = new SPController();

        router.get('/',socioDeNegocioController.getAll)
        router.get('/:socioId',socioDeNegocioController.getId)
        router.post('/crearSocio',socioDeNegocioController.crear)
        router.put('/update',socioDeNegocioController.actualizar)
        router.post('/sp_ins_socios',spSociosController.insertarSocioSP)


        return router;
    }


}