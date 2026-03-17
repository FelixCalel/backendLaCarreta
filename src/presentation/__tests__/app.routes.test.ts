import request from 'supertest';
import express, { Router } from 'express';

const mockCreateRouter = () => {
    const router = Router();
    router.get('/', (req, res) => res.send('mock-route'));
    return router;
};

const mockRouteModule = () => ({
    routes: mockCreateRouter()
});

jest.mock('../middleware/auth.middleware', () => ({
    AuthMiddleware: {
        validateJwt: (req: any, res: any, next: any) => next(),
    }
}));

jest.mock('../enpointSap/routes', () => ({ SapRoutes: mockRouteModule() }));
jest.mock('../catalogos/deu/deu.routes', () => ({ DeuRouter: mockRouteModule() }));
jest.mock('../itemSap/itemsSap.routes', () => ({ __esModule: true, default: mockRouteModule() }));
jest.mock('../deuSap/deuSap.routes', () => ({ __esModule: true, default: mockRouteModule() }));
jest.mock('../catalogos/Empresa/empresa.routes', () => ({ EmpresaRoute: mockRouteModule() }));
jest.mock('../catalogos/ciudad/ciudad.routes', () => ({ ciudadRoute: mockRouteModule() }));
jest.mock('../ventas/Pedidos/pedidos.routes', () => ({ PedidosRoute: mockRouteModule() }));
jest.mock('../ventas/detalleOrden/detallesOrden.routes', () => ({ DetalleOrdenRoute: mockRouteModule() }));
jest.mock('../catalogos/items/item.routes', () => ({ __esModule: true, default: mockRouteModule() }));
jest.mock('../catalogos/opciones/opciones.routes', () => ({ OpcionRoutes: mockRouteModule() }));
jest.mock('../admin/asignarRMOP/asignarRMOP.routes', () => ({ AsignarRMOPRoutes: mockRouteModule() }));
jest.mock('../compras/compras.routes', () => ({ ComprasRouter: mockRouteModule() }));
jest.mock('../produccion/asignarArea/routes', () => ({ AsignarAreaRoutes: mockRouteModule() }));
jest.mock('../admin/asignarMO/asignarMO.routes', () => ({ AsignarMORoutes: mockRouteModule() }));
jest.mock('../admin/auth/routes', () => ({ AuthMicrosfot365Routes: mockRouteModule() }));
jest.mock('../admin/auth_externos/routes', () => ({ UsuarioRoutes: mockRouteModule() }));
jest.mock('../admin/roles/role.routes', () => ({ RoleRoutes: mockRouteModule() }));
jest.mock('../catalogos/ruta/ruta.routes', () => ({ rutaRoute: mockRouteModule() }));
jest.mock('../catalogos/tienda/tienda.routes', () => ({ tiendaRoute: mockRouteModule() }));
jest.mock('../catalogos/Paises/pais.routes', () => ({ paisRoute: mockRouteModule() }));
jest.mock('../catalogos/modulos/modulos.routes', () => ({ ModuloRoutes: mockRouteModule() }));
jest.mock('../admin/permisos/permisos.routes', () => ({ PermisoRoutes: mockRouteModule() }));
jest.mock('../catalogos/proveedores/proveedor.routes', () => ({ ProveedoresRoutes: mockRouteModule() }));
jest.mock('../catalogos/unidadMedida/routes', () => ({ UnidadMedidaRoutes: mockRouteModule() }));
jest.mock('../produccion/area/routes', () => ({ AreaRoutes: mockRouteModule() }));
jest.mock('../produccion/mesa/routes', () => ({ MesaRoutes: mockRouteModule() }));
jest.mock('../produccion/asignarAM/routes', () => ({ AsignarAMRoutes: mockRouteModule() }));
jest.mock('../middleware/sms.routes', () => ({ SmsRoutes: mockRouteModule() }));
jest.mock('../produccion/lineaTiempo/lineaTiempo.routes', () => ({ LineaTiempoRoutes: mockRouteModule() }));
jest.mock('../produccion/lineaTiempoDetalle/lineaTiempoDetalle.routes', () => ({ LineaTiempoDetalleRoutes: mockRouteModule() }));
jest.mock('../produccion/pedidoProd/routes', () => ({ PedidoProduccionRoutes: mockRouteModule() }));
jest.mock('../recetaSap/receta.routes', () => ({ __esModule: true, default: mockRouteModule() }));
jest.mock('../produccion/recetaPedidoProduccion/receta-Pedido.routes', () => ({ __esModule: true, default: mockRouteModule() }));
jest.mock('../produccion/almacen/routes', () => ({ AlmacenRoutes: mockRouteModule() }));
jest.mock('../ControlCalidad/QA.routes', () => ({ QaPedidoRoutes: mockRouteModule() }));
jest.mock('../catalogos/muestreo/muestreo.routes', () => ({ MuestreoRoutes: mockRouteModule() }));
jest.mock('../catalogos/Rechazo/rechazo.routes', () => ({ RechazoRoutes: mockRouteModule() }));
jest.mock('../catalogos/motivosSalida/motivoSalida.routes', () => ({ MotivoSalidaRoutes: mockRouteModule() }));
jest.mock('../notificacion/routes', () => ({ NotificacionRoutes: mockRouteModule() }));

jest.setTimeout(15000);

const { AppRoutes } = require('../routes');
const app = express();
app.use(AppRoutes.routers);

describe('AppRoutes', () => {
    test('should register public routes', async () => {
        const resLogin = await request(app).get('/login/');
        expect(resLogin.status).not.toBe(404);

        const resUser = await request(app).get('/usuarios/');
        expect(resUser.status).not.toBe(404);

        const resSms = await request(app).get('/sms/');
        expect(resSms.status).not.toBe(404);
    });

    test('should register protected routes (check existence)', async () => {
        const routesToCheck = [
            '/sap/api',
            '/sap/items',
            '/api/asignacionMO',
            '/empresa',
            '/items',
            '/compras',
            '/notificaciones'
        ];

        for (const route of routesToCheck) {
            const res = await request(app).get(route + '/');
            if (res.status === 404) {
                console.error(`Route checking failed for: ${route}`);
            }
            expect(res.status).not.toBe(404);
        }
    });
});
