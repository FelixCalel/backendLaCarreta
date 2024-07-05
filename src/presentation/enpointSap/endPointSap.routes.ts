import { Router } from "express";
import { SapController } from "./end-point-sap.controller";
import { SapPath } from "../../../ts";
import { AuthMiddleware } from "../../middleware";


class SapRoutes {


    static get routes(): Router{

        const router = Router();
        const controller = new SapController();


        router.get( SapPath.getAll, [
            AuthMiddleware.validateJwt
      ], controller.listarCatalogoWS);
       // GET ALL DEUS
        router.post( SapPath.getQueryClient, [
            AuthMiddleware.validateJwt
      ], controller.consultarClientes);

        router.get(SapPath.getListClientBusiness, controller.listarSocioNegocio);
        
        router.post(SapPath.createClientBusiness, controller.crearSocioNegocio);
        
        router.put(SapPath.updateClientBusiness, controller.actualizarSocioNegocio);

        return router;
    }
    
}

export default SapRoutes;