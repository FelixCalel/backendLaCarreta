import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { prisma } from '../../data/postgres';
import { DeuEntity } from "../../domain/entities/deu.entity";
import { DeuDatasource } from "../../domain/datasources/deu.datasource";
import { FindOneDeuDto } from "../../domain/dtos/deu/buscar-deu.dto";
import { CreateDeuDto } from "../../domain/dtos/deu/crear-deu.dto";
import { UpdateDeuDto } from "../../domain/dtos/deu/update-deu.dto";
import { CustomError } from "../../domain/errors";

export class DeusDataSourceImpl implements DeuDatasource {
    async create(createDeuDto: CreateDeuDto): Promise<DeuEntity> {
        try {
            const { correlativo } = createDeuDto;
            const dataExist = await prisma.deu.findFirst({ where: { correlativo } });

            if (dataExist) {
                throw CustomError.badRequest("La Sección Deu ya existe");
            }

            const newDoc = await prisma.deu.create({ data: createDeuDto as any });
            console.log('Deu creado exitosamente');
            return DeuEntity.fromObject(newDoc);
        } catch (error) {
            if (error instanceof CustomError) {
                console.error(error.message);
            } else {
                console.error('Error al crear el DEU:', error);
            }
            throw error;
        }
    }

    async getAll(): Promise<DeuEntity[]> {
        const deuDB = await prisma.deu.findMany();
        return deuDB.map(data => DeuEntity.fromObject(data));
    }

    async findById(findOneDeuDto: FindOneDeuDto): Promise<DeuEntity> {
        const { id } = findOneDeuDto;
        const getOneData = await prisma.deu.findFirst({ where: { id, isActive: true } });

        if (getOneData?.isActive === false) throw CustomError.badRequest('Datos no disponibles revisar documentos en la DB');
        if (!getOneData) throw CustomError.badRequest('Datos no encontrados o no existen en la db :C');

        return DeuEntity.fromObject(getOneData);
    }

    async getAllActives(): Promise<DeuEntity[]> {
        const getData = await prisma.deu.findMany({ where: { isActive: true } });
        return getData.map(data => DeuEntity.fromObject(data));
    }

    async getAllInactives(): Promise<DeuEntity[]> {
        const getData = await prisma.deu.findMany({ where: { isActive: false } });
        return getData.map(data => DeuEntity.fromObject(data));
    }

    async delete(id: number): Promise<void> {
        const existingDoc = await prisma.deu.findFirst({ where: { id } });

        if (!existingDoc) {
            throw CustomError.badRequest('Datos no encontrados o no existen en la db');
        }

        if (existingDoc.isActive === false) {
            throw CustomError.badRequest('Este Deu ya está inactivo');
        }

        await prisma.deu.update({
            where: { id },
            data: { isActive: false }
        });
    }

    async updatedById(updateDeuDto: UpdateDeuDto): Promise<DeuEntity> {
        const { id, ...updateData } = updateDeuDto;

        // Filtrar propiedades `undefined`
        const cleanUpdateData: any = {};
        Object.keys(updateData).forEach(key => {
            const keyTyped = key as keyof typeof updateData;
            if (updateData[keyTyped] !== undefined) {
                cleanUpdateData[keyTyped] = updateData[keyTyped];
            }
        });

        const updatedDoc = await prisma.deu.update({
            where: { id },
            data: cleanUpdateData,
        });

        return DeuEntity.fromObject(updatedDoc);
    }
}
