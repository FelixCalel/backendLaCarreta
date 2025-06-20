// import { Request, Response, NextFunction} from 'express';
// import { PriceByListService } from '../../../services';
// import prismadb from '../../../../data/postgres';
// // import { quickSort } from '../../../helpers';
// import { IdListEntry } from '../../../../ts';

// export class PriceByListController {

//     constructor(
//         private readonly pricebylist = new PriceByListService()
//     ){}

//     public queryPriceList = async (
//         req: Request,
//         res: Response,
//         next: NextFunction
//     ) => { 

//         const dbsap = req.body.dbsap;
//         const ipsap = req.body.ipsap;
//         // const PriceList = req.body.PriceList;

//         try {

//             const pricelist_ = await prismadb.allPriceList.findMany({
//                 select:{
//                     idList: true
//                 }
//             })

//             let data: IdListEntry[] = await pricelist_
//             let lastData: string[] = data.map(( id ) => {return id.idList})

//             // const sortedData = quickSort( lastData  )
//             // const sortedData = ["1","2","3","4"] // id
//             // const sortedData = ["11","12","17"] // id
//             const sortedData = ["22","29","30"] // id
//             // const sortedData = ["34","35","36"] // id
//             // const sortedData = ["40"] // id
            
//             const fetchPromises = sortedData.map(( priceList ) => {
//                 return this.pricebylist.priceByListWS({
//                     PriceList: priceList,
//                     dbsap: dbsap,
//                     ipsap: ipsap
//                 })
//             })
            
            
//             const mergeData: any[] = await Promise.all(fetchPromises)
            
//             console.log(mergeData)

//             const allData: Array<object> = mergeData.flat()

//             const mapLists = allData.map(( e: any ) => ({
//                 priceListId: e.PriceList,
//                 productId: e.ItemCode,
//                 price: parseFloat( e.Price)
//             }))

//             const existingProductIds = await prismadb.products.findMany({
//                 select: { code: true } // Assuming 'code' is the unique identifier in your model
//               });
//             const existingProductCodes = new Set(existingProductIds.map(p => p.code));
            
//             const validEntries = mapLists.filter((entry) => existingProductCodes.has(entry.productId));

//             await prismadb.priceListOnProducts.createMany({
//                 data: validEntries, //[ [{},{}], [{},{}]]
//                 skipDuplicates: true
//             })

//             res.status(200).json(mergeData[0][0].PriceList)
//             // res.status(200)

//         } catch (error) {
//             res.status(400).send({
//                 error: error,
//                 msg: 'Cannot get info with the body sent' + error,
//               });
//         }
//     }
// }