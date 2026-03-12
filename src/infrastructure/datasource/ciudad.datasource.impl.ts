import { UpdateCiudadDto } from "../../domain/dtos/ciudad/update.ciudad";
import { Ciudad } from "../../domain/entities/ciudad.entity";
import { CustomError } from "../../domain/errors/custom.error";
import { prisma } from "../../data/postgres";
import { CreateCiudadDto } from "../../domain/dtos/ciudad/create-ciudad";
import { CiudadDatasource } from "../../domain/datasources/ciudad.datasource";

export class CiudadDataSourceImpl implements CiudadDatasource {

    async create(createCiudadDto: CreateCiudadDto): Promise<Ciudad> {
        try {
            const { nombre, paisId } = createCiudadDto;

            if (typeof paisId !== 'number' || isNaN(paisId)) {
                throw new Error('El campo paisId es requerido y debe ser un número válido');
            }

            const pais = await prisma.pais.findUnique({
                where: { id: paisId },
            });

            if (!pais) {
                throw new Error('El país especificado no existe');
            }

            const newDoc = await prisma.ciudad.create({
                data: {
                    paisId: createCiudadDto.paisId,
                    nombre: createCiudadDto.nombre,
                    estaActivo: createCiudadDto.estaActivo,
                    creadoEl: createCiudadDto.creadoEl,
                    actualizadoEl: createCiudadDto.actualizadoEl
                }
            });

            console.log('Ciudad creada exitosamente');
            return Ciudad.fromObject(newDoc);

        } catch (error) {
            console.error('Error al crear la Ciudad:', error);
            throw error;
        }
    }

    async updatedById(updateCiudadDto: UpdateCiudadDto): Promise<Ciudad> {
        const { id, nombre, estaActivo, paisId } = updateCiudadDto;

        const cleanUpdateData: any = {};

        if (nombre) cleanUpdateData.nombre = nombre;
        if (typeof estaActivo !== 'undefined') cleanUpdateData.estaActivo = estaActivo;
        if (paisId) cleanUpdateData.paisId = paisId;

        const updatedDoc = await prisma.ciudad.update({
            where: { id },
            data: cleanUpdateData,
        });

        return Ciudad.fromObject(updatedDoc);
    }


    async getAll(): Promise<Ciudad[]> {
        const ciudadDB = await prisma.ciudad.findMany();
        return ciudadDB.map(data => Ciudad.fromObject(data));
    }

    async getById(id: number): Promise<Ciudad> {
        const getOneData = await prisma.ciudad.findFirst({ where: { id, estaActivo: true } });

        if (getOneData?.estaActivo === false) throw CustomError.badRequest('Datos no disponibles revisar documentos en la DB');
        if (!getOneData) throw CustomError.badRequest('Datos no encontrados o no existen en la db :C');

        return Ciudad.fromObject(getOneData);
    }


    async delete(id: number): Promise<void> {
        try {
            await prisma.ciudad.delete({ where: { id } });
            console.log('Ciudad eliminada exitosamente');
        } catch (error: any) {
            if (error.code === 'P2003') {
                throw CustomError.conflict('No se puede eliminar la ciudad porque tiene registros asociados (tiendas, pedidos o direcciones).');
            }
            throw error;
        }
    }

}
