// import { Router } from 'express';
// import { PriceListController } from './price-list.controller';
// import { PriceListPath } from '../../../../ts'
// import { AuthMiddleware } from '../../../middleware';

// class PriceListRoutes {
    
//     static get routes(): Router {

//         const router = Router()
//         const controller = new PriceListController()

//         router.post( PriceListPath.getAll , [
//             AuthMiddleware.validateJwt
//          ], controller.queryPriceList )

//         return router
//     }
// }

// export default PriceListRoutes