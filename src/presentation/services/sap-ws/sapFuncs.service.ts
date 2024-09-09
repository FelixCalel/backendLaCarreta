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
            console.log('Datos en posicion 1' , objects[0]);
            const mapClients = objects.map((e: ClientWS) => ({
                correlativo: e?.Correlativo || "",
                nit: e?.NIT || '',
                nombre: e?.Nombre || '',
                direccion: e?.Direccion_Fiscal || '',
                telefono: e?.Telefono || 0,
                correo: e?.Correo || '', 
                vendedorId: -1,
                plazoCredito: e?.Plazo_Credito || 0,
                listaPrecio: e?.Lista_Precio || '',
                direccionEntrega: e?.Direccion_Entrega || '',
                estaActivo: e?.Inactivo === "Y" ? false : true,
                creditTerm: e?.Plazo_Credito || 999999,
                codigoVendedor: e?.CodigoVendedor  || '',
                nombreVendedor: e?.NombreVendedor || '',
                validTo: e?.validTo || ''
            }));
            
            for (const deu of mapClients) {
                const deuExist = await prisma.deudor.findFirst({
                    where: {
                        correlativo: deu.correlativo,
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
