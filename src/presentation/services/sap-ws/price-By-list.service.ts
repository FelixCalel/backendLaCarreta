// import { PriceListResponse } from '../../../ts'

import { priceByListClient } from '../../../configs';
import prismadb from '../../../data/postgres';

export class PriceByListService {

    public readonly priceList  = [];

    public async priceByListWS(args: object ){

        
        const data = await priceByListClient(args)


        // const allData: Array<object> = []
        const objects = JSON.parse( data );
        // allData.push(objects ,)
        // console.log( objects )
        // const mapLists = allData.map((e:any) => ({
        //     ItemCode: e.ItemCode,
        //     PriceList: e.PriceList,
        //     Price: e.Price,
        // }))
        // console.log( objects[1] )
        // console.log( mapLists )

        // try {
            
        //     await prismadb.priceListOnProducts.createMany({
        //         data: mapLists,
        //         skipDuplicates: true
        //     })

            return objects

        // } catch (error) {
            
        // }


        
        
    }

}