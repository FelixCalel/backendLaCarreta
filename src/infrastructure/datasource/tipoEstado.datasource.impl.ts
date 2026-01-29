import { CustomError } from "../../domain/errors/custom.error";
import { prisma } from "../../data/postgres";
import { TipoEstadoDatasource } from "../../domain/datasources/tipoEstado.datasource";
import { TipoEstado } from "../../domain/entities/TipoEstado.entity";
import { CreateTipoEstadoDto } from "../../domain/dtos/tipoEstado/crear-tipoEstado.dto";
import { UpdateTipoEstadoDto } from "../../domain/dtos/tipoEstado/update-tipoEstado.dto";


export class TipoEstadoDataSourceImpl implements TipoEstadoDatasource {

    async create(createTipoEstadoDto: CreateTipoEstadoDto): Promise<TipoEstado> {
        try {
            const existingTipoEstado = await prisma.tipoEstado.findFirst({
                where: {
                    nombre: createTipoEstadoDto.nombre
                }
            });

            if (existingTipoEstado) {
                throw CustomError.badRequest(`El tipo de estado con el nombre ${createTipoEstadoDto.nombre} ya existe. Por favor, elige un nombre diferente.`);
            }

            const newDoc = await prisma.tipoEstado.create({
                data: {
                    nombre: createTipoEstadoDto.nombre,
                    descripcion: createTipoEstadoDto.descripcion,
                }
            });

            return TipoEstado.fromObject(newDoc);

        } catch (error) {
            if (error instanceof CustomError) {
                console.error(`CustomError: ${error.message}`);
                throw error;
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

        const updatedDoc = await prisma.tipoEstado.update({
            where: { id },
            data: cleanUpdateData,
        });

        return TipoEstado.fromObject(updatedDoc);
    }

    async getAll(): Promise<TipoEstado[]> {
        const tipoEstadoDB = await prisma.tipoEstado.findMany({
            orderBy: { nombre: 'asc' },
            take: 10,
            skip: 0,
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
