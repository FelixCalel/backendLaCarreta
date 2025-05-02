import { Router } from "express";
import { SapRoutes } from "./enpointSap/routes";
//import { AuthMicrosfot365Routes } from "./auth/routes";
//import { UsuarioRoutes } from "./auth_externos/routes";
import { DeuRouter } from "./catalogos/deu/deu.routes";
import ItemsSapRoutes from "./itemSap/itemsSap.routes";
import DeuSapRoutes from "./deuSap/deuSap.routes";
//import { paisRoute } from "./Paises/pais.routes";
import { EmpresaRoute } from "./catalogos/Empresa/empresa.routes";
import { ciudadRoute } from "./catalogos/ciudad/ciudad.routes";
import { PedidosRoute } from "./Pedidos/pedidos.routes";
import { DetalleOrdenRoute } from "./detalleOrden/detallesOrden.routes";
import ItemRouter from "./catalogos/items/item.routes";
//import { tipoEstadoRoute } from "./tipoEstado/tipoEstado.routes";
//import { ModuloRoutes } from "./modulos/modulos.routes";
import { OpcionRoutes } from "./catalogos/opciones/opciones.routes";
//import { PermisoRoutes } from "./permisos/permisos.routes";
import { AsignarRMOPRoutes } from "./admin/asignarRMOP/asignarRMOP.routes";
import { ProveedoresRoutes } from "./proveedores/proveedor.routes";
import { ComprasRouter } from "./compras/compras.routes";
import { AsignarMORoutes } from "./admin/asignarMO/asignarMO.routes";
import { AuthMicrosfot365Routes } from "./admin/auth/routes";
import { UsuarioRoutes } from "./admin/auth_externos/routes";
import { RoleRoutes } from "./admin/roles/role.routes";
import { rutaRoute } from "./catalogos/ruta/ruta.routes";
import { tiendaRoute } from "./catalogos/tienda/tienda.routes";
import { paisRoute } from "./catalogos/Paises/pais.routes";
import { ModuloRoutes } from "./catalogos/modulos/modulos.routes";
import { PermisoRoutes } from "./admin/permisos/permisos.routes";

export class AppRoutes {

    static get routers(): Router {

        const router = Router();
        // Apis de SAP
        router.use('/sap/api', SapRoutes.routes)
        router.use('/sap/items', ItemsSapRoutes.routes);
        router.use('/sap/deus', DeuSapRoutes.routes);
        // Apis Admind
        router.use('/login', AuthMicrosfot365Routes.routes)
        router.use('/api/asignacionMO', AsignarMORoutes.routes);
        router.use('/api/asignarRMOP', AsignarRMOPRoutes.routes);
        router.use('/usuarios', UsuarioRoutes.routes)
        router.use('/empresa', EmpresaRoute.routes)
        router.use('/deus', DeuRouter.routes)
        router.use('/items', ItemRouter.routes)
        router.use('/form/pedidos', PedidosRoute.routes)
        router.use('/detalle/pedido', DetalleOrdenRoute.routes)
        //router.use('pedido/tipoEstado', tipoEstadoRoute.routes)
        router.use('/ruta', rutaRoute.routes)
        router.use('/tienda', tiendaRoute.routes);
        router.use('/ciudad', ciudadRoute.routes);
        router.use('/pais', paisRoute.routes);
        router.use('/api/modulos', ModuloRoutes.routes);
        router.use('/api/opciones', OpcionRoutes.routes);
        router.use('/api/permisos', PermisoRoutes.routes);
        router.use('/api/roles', RoleRoutes.routes);
        router.use('/proveedor', ProveedoresRoutes.routes);
        router.use('/compras', ComprasRouter.routes);

        return router;
    }
}