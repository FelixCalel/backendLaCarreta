import { Router } from "express";
import { SapController } from "./deuSap.controller";



class DeuSapRoutes {


    static get routes(): Router {

        const router = Router();
        const controller = new SapController();

        router.get('/', controller.listarCatalogoWS);
        router.get('/listarSN', controller.listarSocioNegocio);
        router.post('/creaSN', controller.crearSocioNegocio);
        router.put('/actualizarSN', controller.actualizarSocioNegocio);
        // Para traer todos los Deus de SAP
        router.post('/sincronizarClientes', controller.consultarClientes);
        // src/presentation/routes/deuSap.routes.ts
        router.post("/exportarPedidos", controller.exportarPedidosSAP);


        return router;
    }

}

export default DeuSapRoutes;