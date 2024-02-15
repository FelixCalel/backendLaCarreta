import { Router } from "express";
import { SapRoutes } from "./enpointSap/routes";
import { AuthMicrosfot365Controller } from "./auth/controller";
import { AuthMicrosfot365Routes } from "./auth/routes";
import { SocioDeNegocioRoutes } from "./SocioDeNegocio/routes";
import { UsuarioController } from "./auth_externos/controller";
import { UsuarioRoutes } from "./auth_externos/routes";


export class AppRoutes {

    static get routers(): Router{

        const router = Router();
      
        router.use('/sap/api', SapRoutes.routes)
        router.use('/login', AuthMicrosfot365Routes.routes)
        router.use('/usuarios', UsuarioRoutes.routes)
        router.use('/api/socioDeNegocio', SocioDeNegocioRoutes.routes)

        return router;
        
    }

    
}

