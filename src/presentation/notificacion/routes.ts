import { Router } from "express";
import { NotificacionController } from "./controller";
import { NotificacionService } from "../services/notificacion.service";
import { AuthMiddleware } from "../middleware/auth.middleware";

export class NotificacionRoutes {
    static get routes(): Router {
        const router = Router();
        const service = new NotificacionService();
        const controller = new NotificacionController(service);

        // Middleware de autenticación para todas las rutas
        router.use(AuthMiddleware.validateJwt);

        router.get("/", controller.obtenerNotificaciones);
        router.patch("/marcar-todas/leidas", controller.marcarTodasComoLeidas);
        router.patch("/:id/leido", controller.marcarComoLeida);

        return router;
    }
}
