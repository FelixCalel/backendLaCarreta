import { Router } from 'express'
import { ItemsSapPath } from '../../ts/paths/sap/eItemsSap'
import { ItemsSapController } from './itemsSap.controller'

// import { AuthMiddleware } from '../../middleware'


class ItemsSapRoutes {
     
     static get routes(): Router {

        const router = Router()
        const controller = new ItemsSapController()

        // Para obtener todos los items de SAP 
        router.post('/',controller.queryItems);

        return router
     }
}

export default ItemsSapRoutes