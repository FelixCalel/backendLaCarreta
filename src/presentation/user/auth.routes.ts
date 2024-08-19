// import { Router } from 'express';
// import { AuthService } from '../services/auth.service';
// import { AuthMiddleware } from '../middleware/auth.middleware';
// import { envs } from '../../config/envs';
// import { authRoute } from '../auth/eAuthPaths';
// import { AuthController } from './auth.controller';
// import { EmailService } from '../services/email.service';

// // import { requireUser } from '../middleware/validations';


// class authRouter {

//     static get routes(): Router {

//         const router = Router();
        
//         const emailServices = new EmailService(

//             envs.MAILER_HOST, 
//             envs.MAILER_PORT, 
//             envs.MAILER_USER, 
//             envs.MAILER_SECRET_KEY,
//             envs.SEND_EMAIL
            
//         );
        
//         const authService = new AuthService(emailServices); 
//         const controller = new AuthController(authService); 
        
//         router.post(authRoute.login, controller.loginHandler);
        
//         router.post(authRoute.sigin, controller.registerHandler);
        
//         router.get(authRoute.refreshToken, controller.refreshAccessTokenHandler);
        
//         // router.use(requireUser);
        
//         router.get(authRoute.logout, AuthMiddleware.validateJwt, controller.logoutHandler);
        
//         router.get(`${authRoute.validEmail}/:token`, controller.emailTokenValidation);
            

//         return router;
        
//     }    
      
    
// }

// export default authRouter;
