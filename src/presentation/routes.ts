import { Router } from "express"; 
import { SapRoutes } from "./enpointSap/routes"; 
import { AuthMicrosfot365Routes } from "./auth/routes"; 
import { SocioDeNegocioRoutes } from "./SocioDeNegocio/routes"; 
import { UsuarioRoutes } from "./auth_externos/routes"; 
import { EmpresaRoutes } from "./Empresa/routes"; 
import { TipoSocioRoutes } from "./TipoSocio/routes"; 
import { TipoMonedaRoutes } from "./tipo_moneda/router"; 
import { PaisesRoutes } from "./Country/router"; 
import { BancosRoutes } from "./Bancos/routes"; 
import { DeuRouter } from "./deu/routes"; 
import ItemsSapRoutes from "./itemSap/itemsSap.routes"; 
import DeuSapRoutes from "./deuSap/deuSap.routes"; 
import { companyRoutes } from "./company/company.routes"; 
import { paisRoute } from "./Paises/pais.routes"; 
// import UserRouter from "./user/auth.routes"; 
import { authPaths } from "./auth/eAuthPaths"; 
// import authRouter from "./user/auth.routes"; 
// import UserRouter from "./user/user.routes";

export class AppRoutes {

    static get routers(): Router{

        const router = Router(); 
        // Rutas de ejemplo - Proveedores 
        router.use('/sap/api', SapRoutes.routes) 
        router.use('/login', AuthMicrosfot365Routes.routes) 
        router.use('/usuarios', UsuarioRoutes.routes) 
        router.use('/api/socioDeNegocio', SocioDeNegocioRoutes.routes)
        router.use('/api/empresa', EmpresaRoutes.routes) 
        router.use('/api/tipo_socios',TipoSocioRoutes.routes) 
        router.use('/api/tipo_monedas', TipoMonedaRoutes.routes) 
        router.use('/api/paises',PaisesRoutes.routes); 
        router.use('/api/bancos',BancosRoutes.routes); 


        // router.use( authPaths.auth, authRouter.routes )
        // router.use( '/lacarreta/user', UserRouter.routes )
        // router.use( '/lacarreta/rol', roleRouter.routes  )
        // router.use( '/lacarreta/permission', permissionRouter.routes)
        
 
        // Rutas la carreta 
        router.use('/deu',DeuRouter.routes);
        router.use('/company',companyRoutes.routes);
        router.use('/pais',paisRoute.routes);
        // Conexion con SAP 
        router.use('/sap/items',ItemsSapRoutes.routes);
        router.use('/sap/deus',DeuSapRoutes.routes);
        // router.use('/sap/priceList',.routes);

        return router;
    }

    
}

