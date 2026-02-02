import { CustomError } from "../../domain/errors/custom.error";
import { prisma } from "../../data/postgres";
import { RutaDatasource } from "../../domain/datasources/ruta.datasource";
import { Ruta } from "../../domain/entities/ruta.entity";
import { CreateRutaDto } from "../../domain/dtos/ruta/crear-ruta.dto";
import { UpdateRutaDto } from "../../domain/dtos/ruta/update-ruta.dto";


export class RutaDataSourceImpl implements RutaDatasource {

    async create(createRutaDto: CreateRutaDto): Promise<Ruta> {
        try {
            const existingRuta = await prisma.ruta.findFirst({
                where: {
                    nombre: createRutaDto.nombre
                }
            });

            if (existingRuta) {
                throw CustomError.badRequest(`La ruta con el nombre ${createRutaDto.nombre} ya existe. Por favor, elige un nombre diferente.`);
            }

            const newDoc = await prisma.ruta.create({
                data: {
                    nombre: createRutaDto.nombre,
                    estaActivo: createRutaDto.estaActivo,
                    creadoEl: createRutaDto.creadoEl,
                    actualizadoEl: createRutaDto.actualizadoEl,
                    paisId: createRutaDto.paisId
                }
            });

            return Ruta.fromObject(newDoc);

        } catch (error) {
            if (error instanceof CustomError) {
                console.error(`CustomError: ${error.message}`);
                throw error;
            } else if (error instanceof Error) {
                console.error(`Error: ${error.message}`);
                throw CustomError.internalServer('Error inesperado al crear la ruta.');
            } else {
                console.error('Error desconocido:', error);
                throw CustomError.internalServer('Error desconocido al crear la ruta.');
            }
        }
    }

    async updatedById(updateRutaDto: UpdateRutaDto): Promise<Ruta> {
        const { id, estaActivo, nombre } = updateRutaDto;

        const cleanUpdateData: any = {};
        Object.keys(updateRutaDto).forEach(key => {
            const keyTyped = key as keyof typeof updateRutaDto;
            if (updateRutaDto[keyTyped] !== undefined) {
                cleanUpdateData[keyTyped] = updateRutaDto[keyTyped];
            }
        });

        const updatedDoc = await prisma.ruta.update({
            where: { id },
            data: cleanUpdateData,
        });

        return Ruta.fromObject(updatedDoc);
    }

    async getAll(): Promise<Ruta[]> {
        const rutaDB = await prisma.ruta.findMany({
            include: {
                pais: true,
            },
            orderBy: { creadoEl: 'desc' },
        })
            ;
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
