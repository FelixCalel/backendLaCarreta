import { Router } from "express";
import { UsuarioController } from "./controller";
import { EmailService } from "../../services/email.services";
import { UsuarioDataSourceImpl } from "../../../infrastructure/datasource/usuario.datasource.impl";
import { UsuarioRepositoryImpl } from "../../../infrastructure/repositories/usuario.repository.impl";
import { AuthExternoService } from "../../services/auth_externos.service";
import { AuthMiddleware } from "../../middleware/auth.middleware";

export class UsuarioRoutes {
  static get routes(): Router {
    const router = Router();

    const emailService = new EmailService();
    const usuarioDataSource = new UsuarioDataSourceImpl();
    const usuarioRepositoryImpl = new UsuarioRepositoryImpl(usuarioDataSource);
    const authExternoService = new AuthExternoService(
      emailService,
      usuarioRepositoryImpl
    );
    const usuarioController = new UsuarioController(authExternoService);

    // Rutas Públicas
    router.post("/registro", usuarioController.registro);
    router.post("/login", usuarioController.login);
    router.post("/verify-login", usuarioController.verifyLogin);
    router.post("/verify-phone", usuarioController.verifyPhone);
    router.get("/validate-email/:token", usuarioController.validateToken);
    router.post("/recuperar_clave_email", usuarioController.recuperarClaveEmail);
    router.post("/recuperar-clave", usuarioController.cambiarClave);
    router.post("/recuperar-clave-custom", usuarioController.recuperarClaveCustom);
    router.post("/datos", usuarioController.obtenerDatosPorCorreo);
    router.post("/exchange-token", usuarioController.exchangeFirebaseToken);
    router.post("/sync-verification", usuarioController.sincronizarVerificacion);

    // SMS Password Recovery
    router.post("/recuperar-clave-sms", usuarioController.requestSmsRecovery);
    router.post("/verificar-clave-sms", usuarioController.verifySmsRecovery);
    router.post("/cambiar-clave-sms", usuarioController.resetPasswordSms);

    // Middleware de Autenticación (Todo lo de abajo requiere Token)
    router.use(AuthMiddleware.validateJwt);

    // Rutas Protegidas
    router.get("/todos", usuarioController.getAll);
    router.get("/lista/:id", usuarioController.getAll);
    router.post("/:id/asignar-ruta", usuarioController.asignarRutas);
    router.post("/:id/desasignar-ruta", usuarioController.desasignarRutas);
    router.get("/metadata", usuarioController.getUsuarioMetadata);
    router.put("/estado/:id", usuarioController.actualizarEstado);
    router.post("/sincronizar-contrasena", usuarioController.sincronizarContrasena);
    router.put("/actualizar-rol/:id", usuarioController.actualizarRol);
    router.put("/:id", usuarioController.actualizarUsuario);
    router.get("/:id", usuarioController.getUsuarioById);

    return router;
  }
}
