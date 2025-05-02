import { Router } from "express";

import { SapRoutes } from "./enpointSap/routes";
import { AuthMicrosfot365Routes } from "./auth/routes";
import { UsuarioRoutes } from "./auth_externos/routes";
import { DeuRouter } from "./deu/deu.routes";
import ItemsSapRoutes from "./itemSap/itemsSap.routes";
import DeuSapRoutes from "./deuSap/deuSap.routes";
import { paisRoute } from "./Paises/pais.routes";
import { EmpresaRoute } from "./Empresa/empresa.routes";
import { ciudadRoute } from "./ciudad/ciudad.routes";
import { tiendaRoute } from "./tienda/tienda.routes";
import { rutaRoute } from "./ruta/ruta.routes";
import { PedidosRoute } from "./Pedidos/pedidos.routes";
import { DetalleOrdenRoute } from "./detalleOrden/detallesOrden.routes";
import ItemRouter from "./items/item.routes";
import { tipoEstadoRoute } from "./tipoEstado/tipoEstado.routes";
import { ModuloRoutes } from "./modulos/modulos.routes";
import { OpcionRoutes } from "./opciones/opciones.routes";
import { PermisoRoutes } from "./permisos/permisos.routes";
import { AsignarMORoutes } from "./asignarMO/asignarMO.routes";
import { AsignarRMOPRoutes } from "./asignarRMOP/asignarRMOP.routes";
import { RoleRoutes } from "./roles/role.routes";
import { ProveedoresRoutes } from "./proveedores/proveedor.routes";
import { ComprasRouter } from "./compras/compras.routes";
import { MesaRoutes } from './produccion/mesa/routes';
import { AreaRoutes } from "./produccion/area/routes";
import { AsignarAMRoutes } from "./produccion/asignarAM/routes";
import { AsignarAreaRoutes } from "./produccion/asignarArea/routes";
import { CategoriaRoutes } from "./produccion/categoria/routes";
import { GrupoRoutes } from "./produccion/grupo/routes";

export class AppRoutes {

    static get routers(): Router {

        const router = Router();
        router.use('/sap/api', SapRoutes.routes)
        router.use('/login', AuthMicrosfot365Routes.routes)
        router.use('/usuarios', UsuarioRoutes.routes)
        router.use('/empresa', EmpresaRoute.routes)
        router.use('/deus', DeuRouter.routes)
        router.use('/items', ItemRouter.routes)
        router.use('/form/pedidos', PedidosRoute.routes)
        router.use('/detalle/pedido', DetalleOrdenRoute.routes)
        router.use('pedido/tipoEstado', tipoEstadoRoute.routes)
        router.use('/ruta', rutaRoute.routes)
        router.use('/tienda', tiendaRoute.routes);
        router.use('/ciudad', ciudadRoute.routes);
        router.use('/pais', paisRoute.routes);
        router.use('/sap/items', ItemsSapRoutes.routes);
        router.use('/sap/deus', DeuSapRoutes.routes);
        router.use('/api/modulos', ModuloRoutes.routes);
        router.use('/api/opciones', OpcionRoutes.routes);
        router.use('/api/permisos', PermisoRoutes.routes);
        router.use('/api/asignacionMO', AsignarMORoutes.routes);
        router.use('/api/asignarRMOP', AsignarRMOPRoutes.routes);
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