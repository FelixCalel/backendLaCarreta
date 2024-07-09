import { consultaClientesAsync, listaCatalogoSap } from "../../../config/soapCliente.adapter";
import { prisma } from "../../../data/postgres";
import { ClientEntry, ClientWS } from "../../../domain/entities/ws/sapClients";

export class SapFunctionsService {

    public readonly clientes: ClientWS[] = [];

    public async listarClientes(args: object) {
        try {
            const data = await consultaClientesAsync(args);
            const objects = JSON.parse(data);
            console.log("Datos recibidos de SAP:", objects);

            const mapClients = objects.map((e: ClientWS) => ({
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
            }));

            const existingPriceList = await prisma.priceListOnProducts.findMany({
                select: { priceListId: true }
            });

            const existingPriceListIds = new Set(existingPriceList.map(price => price.priceListId));
            const validDueEntries = mapClients.filter((entry: ClientEntry) => existingPriceListIds.has(entry.mainPriceList));

            //BULK INSERT
            await prisma.deu.createMany({
                data: validDueEntries,
                skipDuplicates: true,
            });

            const datos = await listaCatalogoSap();
            console.log("Datos del catálogo:", datos);
            return datos;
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
