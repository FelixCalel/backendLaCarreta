import { consultaClientesAsync, listaCatalogoSap } from "../../../config/soapCliente.adapter";
import { prisma } from "../../../data/postgres";
import { ClientWS } from "../../../domain/entities/ws/sapClients";

export class SapFunctionsService {
    public readonly clientes: ClientWS[] = [];

    parseDate = (dateString: string): Date => {
        const parts = dateString.split('/');
        if (parts.length === 3) {
            const day = parseInt(parts[0], 10);
            const month = parseInt(parts[1], 10) - 1; // Los meses en JavaScript van de 0 a 11
            const year = parseInt(parts[2].split(' ')[0], 10);
            return new Date(year, month, day);
        }
        return new Date('1900-01-01'); // Fecha por defecto en caso de que la fecha sea inválida
    };
    public async listarClientes(args: object, empresaId: number) {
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
                telefono: e?.Telefono || '',
                correo: e?.Correo || '', 
                vendedorId: e?.Vendedor_id && typeof e.Vendedor_id === 'string' ? parseInt(e.Vendedor_id, 10) : e.Vendedor_id || 0,
                plazoCredito: e?.Plazo_Credito ? parseInt(e.Plazo_Credito, 10) : 0,
                listaPrecio: e?.Lista_Precio ? parseInt(e.Lista_Precio, 10) : 0,
                direccionEntrega: e?.Direccion_Entrega || '',
                estaActivo: e?.Inactivo || '',
                codigoVendedor: e?.CodigoVendedor || '',
                nombreVendedor: e?.NombreVendedor || '',
                validTo: this.parseDate(e?.validTo || '1900-01-01'),
                empresaId: empresaId || 0
            }));
            console.log('Datos que se van a insertar en Prisma:', mapClients);

            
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
function extractNumbers(Telefono: string) {
    throw new Error("Function not implemented.");
}

