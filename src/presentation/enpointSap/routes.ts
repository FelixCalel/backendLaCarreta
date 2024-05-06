import { Router } from "express";
import { SapController } from "./controller";



export class SapRoutes {


    static get routes(): Router{

        const router = Router();
        const sapController = new SapController();


        router.get('/',sapController.listarCatalogoWS);
       // router.get('/listaCatalogoSap',sapController.listarCatalogoWS);
        router.get('/consultaClientes',sapController.consultarClientes);
        router.post('/crearSocioNegocio',sapController.crearSocioNegocio);
        router.put('/actualizarSocioNegocio',sapController.actualizarSocioNegocio);
        router.get('/listarSocioNegocio',sapController.listarSocioNegocio);
        router.get('/sociosFecha',sapController.sociosFecha)

        return router;
    }
    



}