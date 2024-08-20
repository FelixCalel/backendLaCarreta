import { Router } from "express";
import { UsuarioController } from "./controller";
import { AuthExternoService } from "../services/auth_externos.service";
import { EmailService } from "../services/email.services";
import { usuarioRepository } from "../../domain/repositories/usuario.repository";
import { UsuarioRepositoryImpl } from "../../infrastructure/repositories/usuario.repository.impl";
import { usuarioDataSource } from "../../domain/datasources/usuario.datasource";
import { UsuarioDataSourceImpl } from "../../infrastructure/datasource/usuario.datasource.impl";

export class UsuarioRoutes {

    static get routes(): Router {
        const router = Router();

        // Instanciar el servicio de correo electrónico sin pasar argumentos, ya que los obtiene del archivo .env
        const emailServices = new EmailService(); 

        const usuarioDataSource = new UsuarioDataSourceImpl(); 
        const usuarioRepositoryImpl = new UsuarioRepositoryImpl(usuarioDataSource); 
        const usuarioService = new AuthExternoService(emailServices, usuarioRepositoryImpl); 
        const controller = new UsuarioController(usuarioService); 

        // Definir las rutas
        router.post('/registro', controller.registro); 
        router.post('/login', controller.login); 
        router.get('/validate-email/:token', controller.validateToken); 
        router.post('/recuperar_clave_email', controller.recuperarClaveEmail); 
        router.post('/recuperar-clave', controller.cambarClave); 
        router.get('/lista/:id', controller.lista); 
        router.post('/registro_usuario_hijo', controller.crearUsuarioHijo); 
        router.post('/activarUsuarioHijo', controller.activarUsuarioHijo); 

        return router;
    }
}
