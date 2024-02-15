import { Router } from "express";
import { UsuarioController } from "./controller";
import { AuthExternoService } from "../services/auth_externos.service";



export class UsuarioRoutes {


static get routes() : Router{

        const router  = Router();
        const usuarioService = new AuthExternoService();
        const controller = new UsuarioController(usuarioService)

        router.post('/registro', controller.registro )
        router.post('/login', controller.login)

        return router;
}




}