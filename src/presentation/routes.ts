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
import { AsignarAreaRoutes } from "./produccion/asignarArea/routes";
import { AsignarMORoutes } from "./admin/asignarMO/asignarMO.routes";
import { AuthMicrosfot365Routes } from "./admin/auth/routes";
import { UsuarioRoutes } from "./admin/auth_externos/routes";
import { RoleRoutes } from "./admin/roles/role.routes";
import { rutaRoute } from "./catalogos/ruta/ruta.routes";
import { tiendaRoute } from "./catalogos/tienda/tienda.routes";
import { paisRoute } from "./catalogos/Paises/pais.routes";
import { ModuloRoutes } from "./catalogos/modulos/modulos.routes";
import { PermisoRoutes } from "./admin/permisos/permisos.routes";
import { ProveedoresRoutes } from "./catalogos/proveedores/proveedor.routes";
import { AreaRoutes } from "./produccion/area/routes";
import { MesaRoutes } from "./produccion/mesa/routes";
import { AsignarAMRoutes } from "./produccion/asignarAM/routes";
import { SmsRoutes } from "./middleware/sms.routes";
import { LineaTiempoRoutes } from "./produccion/lineaTiempo/lineaTiempo.routes";
import { LineaTiempoDetalleRoutes } from "./produccion/lineaTiempoDetalle/lineaTiempoDetalle.routes";
import { PedidoProduccionRoutes } from "./produccion/pedidoProd/routes";
import PedidoRecetaRoutes from "./recetaSap/receta.routes";
import PedidoRecetaRouter from "./produccion/recetaPedidoProduccion/receta-Pedido.routes";
import { AlmacenRoutes } from "./produccion/almacen/routes";
import Routes from "twilio/lib/rest/Routes";
import { QaPedidoRoutes } from "./ControlCalidad/QA.routes";
import { MuestreoRoutes } from "./catalogos/muestreo/muestreo.routes";
import { RechazoRoutes } from "./catalogos/Rechazo/rechazo.routes";
import { NotificacionRoutes } from "./notificacion/routes";

export class AppRoutes {
    static get routers(): Router {

        const router = Router();
        router.use('/sap/api', SapRoutes.routes)
        router.use('/sap/items', ItemsSapRoutes.routes);
        router.use('/sap/deus', DeuSapRoutes.routes);
        router.use('/sap/receta', PedidoRecetaRoutes.routes);
        router.use('/login', AuthMicrosfot365Routes.routes)
        router.use('/api/asignacionMO', AsignarMORoutes.routes);
        router.use('/api/asignarRMOP', AsignarRMOPRoutes.routes);
        router.use('/usuarios', UsuarioRoutes.routes)
        router.use('/sms/', SmsRoutes.routes)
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
        router.use('/lineaTiempo', LineaTiempoRoutes.routes);
        router.use('/lineaTiempoDetalle', LineaTiempoDetalleRoutes.routes);
        router.use('/pedidoProduccion', PedidoProduccionRoutes.routes);
        router.use('/receta', PedidoRecetaRouter.routes);
        router.use('/almacen', AlmacenRoutes.routes);
        router.use('/qa', QaPedidoRoutes.routes);
        router.use('/muestreo', MuestreoRoutes.routes);
        router.use('/rechazo', RechazoRoutes.routes);
        router.use('/notificaciones', NotificacionRoutes.routes);

        return router;
    }
}