import prismadb from "../../../data/postgres";
import { consultaClientesAsync, listaCatalogoSap } from "../../../configs/soapClient.adapter";
import { ClientWS, ClientEntry } from "../../../ts";

export class SapFunctionsService{

    public readonly clientes: ClientWS[] =[]

    public  async listarClientes(args: object){
    
        const data = await consultaClientesAsync(args);
        const objects = JSON.parse( data );
        console.log( objects )
        // Here we get the CLIENTS 

        const mapClients = objects.map( (e: ClientWS) => ({
            correlativo: e?.Correlativo || '',
            nit: e?.NIT || '',
            name: e?.Nombre || '',
            address: e?.Direccion_Fiscal || '',
            phoneNumber: e?.Telefono || '',
            email: e?.Correo || '',
            deliveryAddress: e?.Direccion_Entrega || '',
            creditTerm: parseInt(e?.Plazo_Credito) || 999999,
            mainPriceList: e?.Lista_Precio || '',
            isActive: e?.Inactivo === "Y" ? false : true
        }))

        const existingPriceList = await prismadb.priceListOnProducts.findMany({
            select:{ priceListId: true }
        })

        const existingPriceLIstIds = new Set( existingPriceList.map( price => price.priceListId))

        const validDueEntries = mapClients.filter((entry: ClientEntry) => existingPriceLIstIds.has(entry.mainPriceList))

         try {
            //BULK INSERT
            await prismadb.deu.createMany({
                data: validDueEntries,
                skipDuplicates: true,
            })
            
            return objects;

         } catch (error) {
            console.log({ msg: error})
         }
    }

    

    public async  listarCatalogoSap() {

        // Here we get the catalog service
        const datos = listaCatalogoSap();
        console.log(datos);

        return datos;
    }

   
}