import { Router } from 'express'
import { ItemsSapController } from './itemsSap.controller'
import { AuthMiddleware } from '../middleware/auth.middleware'

class ItemsSapRoutes {

   static get routes(): Router {

      const router = Router()
      const controller = new ItemsSapController()
      // Para obtener todos los items de SAP 
      router.post('/sincronizarItems', [AuthMiddleware.validateJwt], controller.queryItems);
      // Para consultar stock especifico de SAP
      router.post('/stock', [AuthMiddleware.validateJwt], controller.queryStock);

      return router
   }
}

export default ItemsSapRoutes