import { CustomError } from "../../domain/errors/custom.error";
import { prisma } from "../../data/postgres";
import { TipoEstadoDatasource } from "../../domain/datasources/tipoEstado.datasource";
import { TipoEstado } from "../../domain/entities/TipoEstado.entity";
import { CreateTipoEstadoDto } from "../../domain/dtos/tipoEstado/crear-tipoEstado.dto";
import { UpdateTipoEstadoDto } from "../../domain/dtos/tipoEstado/update-tipoEstado.dto";


export class TipoEstadoDataSourceImpl implements TipoEstadoDatasource {

    async create(createTipoEstadoDto: CreateTipoEstadoDto): Promise<TipoEstado> {
        try {
            console.log("Nuevo tipo de estado");
            console.log(createTipoEstadoDto);
            // Verifica si ya existe un tipo de estado con el mismo nombre
            const existingTipoEstado = await prisma.tipoEstado.findFirst({
                where: {
                    nombre: createTipoEstadoDto.nombre
                }
            });

            if (existingTipoEstado) {
                throw CustomError.badRequest(`El tipo de estado con el nombre ${createTipoEstadoDto.nombre} ya existe. Por favor, elige un nombre diferente.`);
            }

            // Crear el tipo de estado si no existe
            const newDoc = await prisma.tipoEstado.create({ 
                data: {
                    nombre: createTipoEstadoDto.nombre,
                    descripcion: createTipoEstadoDto.descripcion,
                }
            });

            console.log('Tipo de estado creado exitosamente:', newDoc);
            return TipoEstado.fromObject(newDoc);

        } catch (error) {
            // Verificación del tipo de error
            if (error instanceof CustomError) {
                console.error(`CustomError: ${error.message}`);
                throw error;  // Re-lanzamos el error para manejarlo a nivel del controlador
            } else if (error instanceof Error) {
                console.error(`Error: ${error.message}`);
                throw CustomError.internalServer('Error inesperado al crear el tipo de estado.');
            } else {
                console.error('Error desconocido:', error);
                throw CustomError.internalServer('Error desconocido al crear el tipo de estado.');
            }
        }
    }

    async updatedById(updateTipoEstadoDto: UpdateTipoEstadoDto): Promise<TipoEstado> {
        const { id, nombre, descripcion } = updateTipoEstadoDto;

        const cleanUpdateData: any = {};
        Object.keys(updateTipoEstadoDto).forEach(key => {
            const keyTyped = key as keyof typeof updateTipoEstadoDto;
            if (updateTipoEstadoDto[keyTyped] !== undefined) {
                cleanUpdateData[keyTyped] = updateTipoEstadoDto[keyTyped];
            }
        });

        console.log('Datos a actualizar en la DB:', cleanUpdateData);

        const updatedDoc = await prisma.tipoEstado.update({
            where: { id },
            data: cleanUpdateData,
        });

        return TipoEstado.fromObject(updatedDoc);
    }

    async getAll(): Promise<TipoEstado[]> {
        const tipoEstadoDB = await prisma.tipoEstado.findMany({
            orderBy: { nombre: 'asc' },  // Ordena los tipos de estado por nombre
            take: 10,  // Limita la cantidad de resultados a 10
            skip: 0,   // No saltea resultados (puede ser usado para paginación)
        });

        return tipoEstadoDB.map(data => TipoEstado.fromObject(data));
    }

    async getById(id: number): Promise<TipoEstado> {
        const getOneData = await prisma.tipoEstado.findFirst({ where: { id } });

        if (!getOneData) throw CustomError.badRequest('Datos no encontrados o no existen en la DB');
    
        return TipoEstado.fromObject(getOneData);
    }

    async delete(id: number): Promise<void> {
        await prisma.tipoEstado.delete({ where: { id } });
        console.log('Tipo de estado eliminado exitosamente');
    }
}
