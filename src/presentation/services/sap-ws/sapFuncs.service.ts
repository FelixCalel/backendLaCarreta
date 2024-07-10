import { consultaClientesAsync, listaCatalogoSap } from "../../../config/soapCliente.adapter";
import { prisma } from "../../../data/postgres";
import { ClientEntry, ClientWS } from "../../../domain/entities/ws/sapClients";

export class SapFunctionsService {

    public readonly clientes: ClientWS[] = [];

    public async listarClientes(args: object, companyId: number) {

        try {

            const data = await consultaClientesAsync(args);
            const objects = JSON.parse(data);
            console.log("Datos recibidos de SAP:");

            const mapClients = objects.map((e: ClientWS) => ({
                correlativo: e?.Correlativo || "",
                nit: e?.NIT || '',
                name: e?.Nombre || '',
                address: e?.Direccion_Fiscal || '',
                phoneNumber: e?.Telefono || '',
                email: e?.Correo || '',
                deliveryAddress: e?.Direccion_Entrega || '',
                creditTerm: parseInt(e?.Plazo_Credito) || 999999,
                // mainPriceList: e?.Lista_Precio || '',
                isActive: e?.Inactivo === "Y" ? false : true,
                companyId:companyId,
            }));

            console.log(mapClients);
            // console.log(objects);

            const existingPriceList = await prisma.priceListOnProducts.findMany({
                select: { priceListId: true }
            });

            const existingPriceListIds = new Set(existingPriceList.map(price => price.priceListId));
            const validDueEntries = mapClients.filter((entry: ClientEntry) => existingPriceListIds.has(entry.mainPriceList));
            // console.log(validDueEntries);
            // console.log("Datos que se intentarán insertar:", JSON.stringify(mapClients, null, 2));

            //BULK INSERT
            try {
                await prisma.deu.createMany({
                    data: mapClients,
                    skipDuplicates: true,
                });
            } catch (error) {
            console.error("No se pudo mandar el BULK:", error);
            }

            return objects;
        } catch (error) {
            console.error("Error al listar el catálogo SAP:", error);
            throw error;
        }
    }

    public async listarCatalogoSap() {
        try {
            // Asegúrate de usar 'await' si 'listaCatalogoSap' es una función asíncrona
            const datos = await listaCatalogoSap();
            console.log("Datos del catálogo:", datos);
            return datos;
        } catch (error) {
            console.error("Error al listar el catálogo SAP:", error);
            throw error;
        }
    }
    
}
