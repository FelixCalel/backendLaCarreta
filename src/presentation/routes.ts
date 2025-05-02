import { Router } from "express";
import { SapRoutes } from "./enpointSap/routes";
import { DeuRouter } from "./catalogos/deu/deu.routes";
import ItemsSapRoutes from "./itemSap/itemsSap.routes";
import DeuSapRoutes from "./deuSap/deuSap.routes";
import { EmpresaRoute } from "./catalogos/Empresa/empresa.routes";
import { ciudadRoute } from "./catalogos/ciudad/ciudad.routes";
import { PedidosRoute } from "./ventas/Pedidos/pedidos.routes";
import { DetalleOrdenRoute } from "./ventas/detalleOrden/detallesOrden.routes";
import ItemRouter from "./catalogos/items/item.routes";
import { OpcionRoutes } from "./catalogos/opciones/opciones.routes";
import { AsignarRMOPRoutes } from "./admin/asignarRMOP/asignarRMOP.routes";
import { ComprasRouter } from "./compras/compras.routes";
import { MesaRoutes } from './produccion/mesa/routes';
import { CategoriaRoutes } from "./categoria/routes";
import { GrupoRoutes } from "./grupo/routes";
import { AreaRoutes } from "./produccion/area/routes";
import { AsignarAMRoutes } from "./produccion/asignarAM/routes";
import { AsignarAreaRoutes } from "./produccion/asignarArea/routes";
import { CategoriaRoutes } from "./produccion/categoria/routes";
import { GrupoRoutes } from "./produccion/grupo/routes";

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
        router.use('/mesa', MesaRoutes.routes);
        router.use('/area', AreaRoutes.routes);
        router.use('/asignarAM', AsignarAMRoutes.routes);
        router.use('/asignarArea', AsignarAreaRoutes.routes);
        router.use('/categoria', CategoriaRoutes.routes);
        router.use('/grupo', GrupoRoutes.routes);

        return router;
    }
}