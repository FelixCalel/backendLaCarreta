import { Router } from "express"; 
import { SapRoutes } from "./enpointSap/routes"; 
import { AuthMicrosfot365Routes } from "./auth/routes"; 
import { UsuarioRoutes } from "./auth_externos/routes"; 

import { DeuRouter } from "./deu/routes"; 
import ItemsSapRoutes from "./itemSap/itemsSap.routes"; 
import DeuSapRoutes from "./deuSap/deuSap.routes"; 
import { paisRoute } from "./Paises/pais.routes"; 
// import UserRouter from "./user/auth.routes"; 
import { authPaths } from "./auth/eAuthPaths"; 
import { EmpresaRoute } from "./Empresa/empresa.routes";
import { ciudadRoute } from "./ciudad/ciudad.routes";
import { tiendaRoute } from "./tienda/tienda.routes";
// import authRouter from "./user/auth.routes"; 
// import UserRouter from "./user/user.routes";

export class AppRoutes {

    static get routers(): Router{

        const router = Router(); 
        router.use('/sap/api', SapRoutes.routes) 
        router.use('/login', AuthMicrosfot365Routes.routes) 
        router.use('/usuarios', UsuarioRoutes.routes) 
        router.use('/empresa', EmpresaRoute.routes) 

        // router.use( authPaths.auth, authRouter.routes )
        // router.use( '/lacarreta/user', UserRouter.routes )
        // router.use( '/lacarreta/rol', roleRouter.routes  )
        // router.use( '/lacarreta/permission', permissionRouter.routes)
        router.use('/tienda', tiendaRoute.routes);
        router.use('/ciudad',ciudadRoute.routes);
        router.use('/pais',paisRoute.routes);
        // // // Conexion con SAP 
        // // router.use('/sap/items',ItemsSapRoutes.routes);
        // // router.use('/sap/deus',DeuSapRoutes.routes);
        // router.use('/sap/priceList',.routes);

        return router;
    }

    
}