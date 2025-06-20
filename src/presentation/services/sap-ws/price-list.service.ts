
import { priceListClient } from '../../../config';
import { prisma } from '../../../data/postgres';
import { PriceListResponse } from '../../../domain/interfaces/iServices/iPricelist';


export class PriceListService {

    public readonly priceList = [];

    // public async priceListWS(args: object ){

    //     const data = await priceListClient(args)
    //     const objects = JSON.parse( data );

    //     const mapPriceList = objects.map(( e: PriceListResponse ) => ({
    //         userId: 'd97f1abd-0213-4aaf-9bcc-b4c799c0059c',
    //         idList: e.ListNum,
    //         name: e.ListName,
    //     }))

    //     try {
    //         await prisma.allPriceList.createMany({
    //             data: mapPriceList, 
    //             skipDuplicates: true,
    //         })

    //         return objects;

    //     } catch (error) {
    //         console.log({
    //             msg: error
    //         })
    //     }
    // }

}