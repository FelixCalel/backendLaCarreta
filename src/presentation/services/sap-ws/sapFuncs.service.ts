import { consultaClientesAsync, listaCatalogoSap } from "../../../config/soapCliente.adapter";
import { prisma } from "../../../data/postgres";
import { ClientWS } from "../../../domain/entities/ws/sapClients";

export class SapFunctionsService {
    public readonly clientes: ClientWS[] = [];

    public async listarClientes(args: object, companyId: number) {
        console.log("Iniciando la obtención de datos de clientes de SAP con argumentos:", args);
        try {
            const data = await consultaClientesAsync(args);
            const objects = JSON.parse(data);
            console.log("Datos recibidos de SAP para clientes:", objects.length);

            const mapClients = objects.map((e: ClientWS) => ({
                correlativo: e?.Correlativo || "",
                nit: e?.NIT || '',
                name: e?.Nombre || '',
                address: e?.Direccion_Fiscal || '',
                phoneNumber: e?.Telefono || '',
                email: e?.Correo || '',
                deliveryAddress: e?.Direccion_Entrega || '',
                creditTerm: parseInt(e?.Plazo_Credito) || 999999,
                isActive: e?.Inactivo === "Y" ? false : true,
                companyId: companyId,
            }));
            
            for (const deu of mapClients) {
                const deuExist = await prisma.deudor.findFirst({
                    where: {
                        correlativo: deu.correlativo,
                        companyId: deu.companyId
                    },
                });

                if (!deuExist) {
                    await prisma.deudor.create({
                        data: deu
                    });
                    console.log(`Cliente creado con correlativo: ${deu.correlativo}`);
                } else {
                    console.log(`Clientes ya existen y no se duplicará...`);
                    //break;
                }
            }
            return objects;
        } catch (error) {
            console.error("Error al procesar clientes de SAP:", error);
            throw error;
        }
    }

    public async listarCatalogoSap() {
        console.log("Iniciando la solicitud del catálogo de SAP...");
        try {
            const datos = await listaCatalogoSap();
            console.log("Datos del catálogo recibidos:", datos);
            return datos;
        } catch (error) {
            console.error("Error al listar el catálogo SAP:", error);
            throw error;
        }
    }
}
