import { Tienda } from "../../domain/entities/tienda.entity";
import { CustomError } from "../../domain/errors/custom.error";
import { prisma } from "../../data/postgres";
import { CreateTiendaDto } from "../../domain/dtos/tienda/crear-tienda.dto";
import { UpdateTiendaDto } from "../../domain/dtos/tienda/update-tienda.dto";
import { TiendaDatasource } from "../../domain/datasources/tienda.datasource";

export class TiendaDataSourceImpl implements TiendaDatasource {

    async create(createTiendaDto: CreateTiendaDto): Promise<Tienda> {
        try {
            // Primero, verifica si ya existe una tienda con el mismo nombre
            const existingTienda = await prisma.tienda.findFirst({
                where: {
                    nombre: createTiendaDto.nombre
                }
            });

            if (existingTienda) {
                throw CustomError.badRequest(`La tienda con el nombre ${createTiendaDto.nombre} ya existe. Por favor, elige un nombre diferente.`);
            }

            // Redondear el descuento a dos decimales antes de guardar en la base de datos
            createTiendaDto.descuento = parseFloat(createTiendaDto.descuento.toFixed(2));

            // Crear la tienda si no existe
            const newDoc = await prisma.tienda.create({
                data: {
                    nombre: createTiendaDto.nombre,
                    descuento: createTiendaDto.descuento ?? 0, // Asegura que si no hay descuento, se coloque 0
                    estaActivo: createTiendaDto.estaActivo, // Asegúrate de que es booleano
                    ciudadId: createTiendaDto.ciudadId,
                    rutaId: createTiendaDto.rutaId,
                    deudorId: createTiendaDto.deudorId,
                    usuarioCreadoPorId: createTiendaDto.usuarioCreadoPorId,
                    creadoEl: new Date(),
                    actualizadoEl: new Date()
                }
            });


            console.log('Tienda creada exitosamente:', newDoc);
            return Tienda.fromObject(newDoc);

        } catch (error) {
            // Verificación del tipo de error
            if (error instanceof CustomError) {
                // Es un CustomError, lo manejamos
                console.error(`CustomError: ${error.message}`);
                throw error;  // Re-lanzamos el error para manejarlo a nivel del controlador
            } else if (error instanceof Error) {
                // Error genérico (no es CustomError)
                console.error(`Error: ${error.message}`);
                throw CustomError.internalServer('Error inesperado al crear la tienda.');
            } else {
                // Para cualquier otro tipo de error desconocido
                console.error('Error desconocido:', error);
                throw CustomError.internalServer('Error desconocido al crear la tienda.');
            }
        }
    }

    async updatedById(updateTiendaDto: UpdateTiendaDto): Promise<Tienda> {
        const { id, estaActivo, nombre, descuento, ciudadId, rutaId, deudorId, usuarioActualizadoPorId } = updateTiendaDto;  // Campos según la entidad

        const cleanUpdateData: any = {};
        Object.keys(updateTiendaDto).forEach(key => {
            const keyTyped = key as keyof typeof updateTiendaDto;
            if (updateTiendaDto[keyTyped] !== undefined) {
                cleanUpdateData[keyTyped] = updateTiendaDto[keyTyped];
            }
        });

        console.log('Datos a actualizar en la DB:', cleanUpdateData);

        const updatedDoc = await prisma.tienda.update({
            where: { id },  // Actualiza por el id de la tienda
            data: cleanUpdateData,
        });

        return Tienda.fromObject(updatedDoc);
    }

    async getAll(): Promise<Tienda[]> {
        const tiendaDB = await prisma.tienda.findMany({
            include: {
                ciudad: true,
                ruta: true,
                deudor: true,
            },
            orderBy: { creadoEl: 'desc' },  // Ordena las tiendas por fecha de creación en orden descendente
            take: 10,  // Limita la cantidad de resultados a 10
            skip: 0,  // No saltea resultados (puede ser usado para páginación)
        });
        return tiendaDB.map(data => Tienda.fromObject(data));
    }

    async getById(id: number): Promise<Tienda> {
        const getOneData = await prisma.tienda.findFirst({ where: { id, estaActivo: true } });

        if (getOneData?.estaActivo === false) throw CustomError.badRequest('Datos no disponibles revisar documentos en la DB');
        if (!getOneData) throw CustomError.badRequest('Datos no encontrados o no existen en la DB');

        return Tienda.fromObject(getOneData);
    }

    async delete(id: number): Promise<void> {
        await prisma.tienda.delete({ where: { id } });
        console.log('Tienda eliminada exitosamente');
    }
}
