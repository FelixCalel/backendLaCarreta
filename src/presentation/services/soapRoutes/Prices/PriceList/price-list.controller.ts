// import { Request, Response, NextFunction} from 'express';

// import { PriceListService } from '../../../services';

// export class PriceListController {

//     constructor(
//         private readonly pricelist = new PriceListService()
//     ){}

//     public queryPriceList = async (
//         req: Request,
//         res: Response,
//         next: NextFunction
//     ) => {

//         const dbsap = req.body.dbsap;
//         const ipsap = req.body.ipsap;

//         try {

//             const data = await this.pricelist.priceListWS({
//                 dbsap: dbsap,
//                 ipsap: ipsap
//             })
            
//             res.status(200).json(data)

//         } catch (error) {
//             res.status(400).send({
//                 error: error,
//                 msg: 'Cannot get info with the body sent' + error,
//               });
//         }
//     }
// }