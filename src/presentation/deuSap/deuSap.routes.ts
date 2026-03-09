import { Router } from "express";
import { SapController } from "./deuSap.controller";
import { AuthMiddleware } from "../middleware/auth.middleware";



class DeuSapRoutes {


    static get routes(): Router {

        const router = Router();
        const controller = new SapController();

        router.get('/', controller.listarCatalogoWS);
        router.get('/listarSN', controller.listarSocioNegocio);
        router.post('/creaSN', controller.crearSocioNegocio);
        router.put('/actualizarSN', controller.actualizarSocioNegocio);
        router.post('/sincronizarClientes', [AuthMiddleware.validateJwt], controller.consultarClientes);
        router.post("/exportarPedidos", controller.exportarPedidosSAP);
        // Exportar pedido de produccion 
        router.post("/exportarProduccion", controller.exportarProduccionPedidoSap)
        // Exportar orden de fabricación 
        router.post("/exportarOrdenFabricacion", controller.exportarOrdenFabricacionSAP);

        return router;
    }

}

export default DeuSapRoutes;