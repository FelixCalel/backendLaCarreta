import { PaisDatasource } from "../../domain/datasources/pais.datasource";
import { CreatePaisDto } from "../../domain/dtos/pais/create-pais";
import { UpdatePaisDto } from "../../domain/dtos/pais/update.pais";
import { Pais } from "../../domain/entities/pais.entity";
import { CustomError } from "../../domain/errors/custom.error";
import { prisma } from "../../data/postgres";
import { FindOnePaisDto } from "../../domain/dtos/pais/buscar-pais";

export class PaisDataSourceImpl implements PaisDatasource {

    async create(createPaisDto: CreatePaisDto): Promise<Pais> {
        try {
            const { nombre } = createPaisDto;
            const dataExist = await prisma.pais.findFirst({ where: { nombre } });

            if (dataExist) {
                throw CustomError.badRequest("El Pais ya existe");
            }

            const newDoc = await prisma.pais.create({
                data: {
                    nombre: createPaisDto.nombre,
                    dialCode: createPaisDto.dialCode,
                    estaActivo: createPaisDto.estaActivo,
                    creadoEl: createPaisDto.creadoEl,
                    actualizadoEl: createPaisDto.actualizadoEl
                }
            });
            console.log('Pais creado exitosamente');
            return Pais.fromObject(newDoc);
        } catch (error) {
            if (error instanceof CustomError) {
                console.error(error.message);
            } else {
                console.error('Error al crear el Pais:', error);
            }
            throw error;
        }
    }

    async updatedById(updatePaisDto: UpdatePaisDto): Promise<Pais> {
        const { id, nombre, dialCode, estaActivo } = updatePaisDto;

        const cleanUpdateData: any = {};
        Object.keys(updatePaisDto).forEach(key => {
            const keyTyped = key as keyof typeof updatePaisDto;
            if (updatePaisDto[keyTyped] !== undefined) {
                cleanUpdateData[keyTyped] = updatePaisDto[keyTyped];
            }
        });

        if (nombre !== undefined) {
            const duplicate = await prisma.pais.findFirst({
                where: {
                    AND: [
                        { id: { not: id } },
                        { nombre },
                        { dialCode },
                        { estaActivo: true }
                    ]
                }
            });

            if (duplicate) {
                throw CustomError.badRequest('Ya existe un registro con los mismos datos activos');
            }
        }

        const updatedDoc = await prisma.pais.update({
            where: { id },
            data: cleanUpdateData,
        });

        return Pais.fromObject(updatedDoc);
    }

    async getAll(): Promise<Pais[]> {
        const paisDB = await prisma.pais.findMany();
        return paisDB.map(data => Pais.fromObject(data));
    }

    async getById(findOnePaisDto: FindOnePaisDto): Promise<Pais> {
        const { id } = findOnePaisDto;
        const getOneData = await prisma.pais.findFirst({ where: { id, estaActivo: true } });

        if (getOneData?.estaActivo === false) throw CustomError.badRequest('Datos no disponibles revisar documentos en la DB');
        if (!getOneData) throw CustomError.badRequest('Datos no encontrados o no existen en la db :C');

        return Pais.fromObject(getOneData);
    }

    async delete(id: number): Promise<void> {
        try {
            await prisma.pais.delete({ where: { id } });
            console.log('Pais eliminado exitosamente');
        } catch (error: any) {
            if (error.code === 'P2003') {
                throw CustomError.conflict('No se puede eliminar el país porque tiene registros asociados (ciudades, rutas, empresas o usuarios).');
            }
            throw error;
        }
    }

}
