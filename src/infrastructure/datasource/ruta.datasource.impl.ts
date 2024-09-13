import { CustomError } from "../../domain/errors/custom.error";
import { prisma } from "../../data/postgres";
import { RutaDatasource } from "../../domain/datasources/ruta.datasource";
import { Ruta } from "../../domain/entities/ruta.entity";
import { CreateRutaDto } from "../../domain/dtos/ruta/crear-ruta.dto";
import { UpdateRutaDto } from "../../domain/dtos/ruta/update-ruta.dto";


export class RutaDataSourceImpl implements RutaDatasource {

    async create(createRutaDto: CreateRutaDto): Promise<Ruta> {
        try {
<<<<<<< HEAD
=======
            console.log("nueva ruta");
            console.log(createRutaDto);
>>>>>>> recuperar-cambios
            // Primero, verifica si ya existe una ruta con el mismo nombre
            const existingRuta = await prisma.ruta.findFirst({
                where: {
                    nombre: createRutaDto.nombre
                }
            });

            if (existingRuta) {
                throw CustomError.badRequest(`La ruta con el nombre ${createRutaDto.nombre} ya existe. Por favor, elige un nombre diferente.`);
            }

            // Crear la ruta si no existe
            const newDoc = await prisma.ruta.create({ 
                data: {
                    nombre: createRutaDto.nombre,
                    estaActivo: createRutaDto.estaActivo,
<<<<<<< HEAD
                    usuarioId: createRutaDto.usuarioId,
                    creadoEl: createRutaDto.creadoEl,
                    actualizadoEl: createRutaDto.actualizadoEl
=======
                    creadoEl: createRutaDto.creadoEl,
                    actualizadoEl: createRutaDto.actualizadoEl,
                    paisId: createRutaDto.paisId
>>>>>>> recuperar-cambios
                }
            });

            console.log('Ruta creada exitosamente:', newDoc);
            return Ruta.fromObject(newDoc);

        } catch (error) {
            // Verificación del tipo de error
            if (error instanceof CustomError) {
                // Es un CustomError, lo manejamos
                console.error(`CustomError: ${error.message}`);
                throw error;  // Re-lanzamos el error para manejarlo a nivel del controlador
            } else if (error instanceof Error) {
                // Error genérico (no es CustomError)
                console.error(`Error: ${error.message}`);
                throw CustomError.internalServer('Error inesperado al crear la ruta.');
            } else {
                // Para cualquier otro tipo de error desconocido
                console.error('Error desconocido:', error);
                throw CustomError.internalServer('Error desconocido al crear la ruta.');
            }
        }
    }
    
    async updatedById(updateRutaDto: UpdateRutaDto): Promise<Ruta> {
<<<<<<< HEAD
        const { id, estaActivo, nombre, usuarioId } = updateRutaDto;  // Campos según la entidad
=======
        const { id, estaActivo, nombre } = updateRutaDto;  // Campos según la entidad
>>>>>>> recuperar-cambios
    
        const cleanUpdateData: any = {};
        Object.keys(updateRutaDto).forEach(key => {
            const keyTyped = key as keyof typeof updateRutaDto;
            if (updateRutaDto[keyTyped] !== undefined) {
                cleanUpdateData[keyTyped] = updateRutaDto[keyTyped];
            }
        });
    
        console.log('Datos a actualizar en la DB:', cleanUpdateData);
    
        const updatedDoc = await prisma.ruta.update({
            where: { id },  // Actualiza por el id de la ruta
            data: cleanUpdateData,
        });
    
        return Ruta.fromObject(updatedDoc);
    }
    
    async getAll(): Promise<Ruta[]> {
<<<<<<< HEAD
        const rutaDB = await prisma.ruta.findMany();
=======
        const rutaDB = await prisma.ruta.findMany({
            include: {
                pais: true,
            },
            orderBy: { creadoEl: 'desc' },  // Ordena las tiendas por fecha de creación en orden descendente
            take: 10,  // Limita la cantidad de resultados a 10
            skip: 0,  // No saltea resultados (puede ser usado para páginación)
        })
        ;
>>>>>>> recuperar-cambios
        return rutaDB.map(data => Ruta.fromObject(data));
    }
    
    async getById(id: number): Promise<Ruta> {
        const getOneData = await prisma.ruta.findFirst({ where: { id, estaActivo: true } });
    
        if (getOneData?.estaActivo === false) throw CustomError.badRequest('Datos no disponibles revisar documentos en la DB');
        if (!getOneData) throw CustomError.badRequest('Datos no encontrados o no existen en la DB');
    
        return Ruta.fromObject(getOneData);
    }
    
    async delete(id: number): Promise<void> {
        await prisma.ruta.delete({ where: { id } });
        console.log('Ruta eliminada exitosamente');
    }
}
