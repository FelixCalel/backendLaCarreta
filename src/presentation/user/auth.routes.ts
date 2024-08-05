import { Router } from 'express';
import { AuthService } from '../services/auth.service';
import { AuthMiddleware } from '../middleware/auth.middleware';
import { EmailService } from '../services/email.service';
import { envs } from '../../config/envs';
import { authRoute } from '../auth/eAuthPaths';
import { AuthController } from './auth.controller';
// import { requireUser } from '../middleware/validations';

const router = Router();

const emailServices = new EmailService(
    envs.MAILER_HOST,
    envs.MAILER_PORT,
    envs.MAILER_USER,
    envs.MAILER_SECRET_PASSWORD,
    envs.SEND_EMAILL
);

const authService = new AuthService(emailServices);
const controller = new AuthController(authService, emailServices); // Pasa ambos argumentos aquí

router.post(authRoute.login, controller.loginHandler);

router.post(authRoute.sigin, controller.registerHandler);

router.get(authRoute.refreshToken, controller.refreshAccessTokenHandler);

// router.use(requireUser);

router.get(authRoute.logout, AuthMiddleware.validateJwt, controller.logoutHandler);

router.get(`${authRoute.validEmail}/:token`, controller.emailTokenValidation);

export default router;
