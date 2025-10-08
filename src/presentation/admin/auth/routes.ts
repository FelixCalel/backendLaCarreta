import { Router } from "express";
import { AuthMicrosfot365Controller } from "./controller";
import { authController } from "./authController";
import { AuthMiddleware } from "../../middleware/auth.middleware";

export class AuthMicrosfot365Routes {
    static get routes(): Router {
        const route = Router();
        const authMicrosoft365Controller = new AuthMicrosfot365Controller();

        route.get("/signin", authMicrosoft365Controller.signin);
        route.get("/", authMicrosoft365Controller.callback);
        route.get("/logout", authMicrosoft365Controller.logout);

        // ===== JWT =====
        route.post("/login", authController.login);
        // Ruta REST esperada por el frontend: /api/login/firebase
        route.post("/firebase", authController.loginWithFirebase);
        // Alias de compatibilidad (antes quedaba /api/login/login/firebase)
        route.post("/login/firebase", authController.loginWithFirebase);
        route.post("/refresh-token", authController.refreshToken);
        route.get("/me", AuthMiddleware.validateJwt, authController.me);
        route.get("/permissions", AuthMiddleware.validateJwt, authController.permissions);
        route.get("/publico", authController.publico);
        route.get("/privado", AuthMiddleware.validateJwt, authController.privado);
        return route;
    }
}
