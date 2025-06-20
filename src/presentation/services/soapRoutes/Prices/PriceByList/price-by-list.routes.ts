// import { Router } from 'express';
// import { PriceByListController } from './price-by-list.controller';
// import { PriceByListPath } from '../../../../ts'
// import { AuthMiddleware } from '../../../middleware';

// class PriceByListRoutes {
    
//     static get routes(): Router {

//         const router = Router()
//         const controller = new PriceByListController()

//         router.post( PriceByListPath.getAll , [
//             AuthMiddleware.validateJwt
//          ], controller.queryPriceList )

//         return router
//     }
// }

// export default PriceByListRoutes