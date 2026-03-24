import { prisma } from '../../data/postgres';
import { Deudor } from "../../domain/entities/deu.entity";
import { DeuDatasource } from "../../domain/datasources/deu.datasource";
import { FindOneDeuDto } from "../../domain/dtos/deu/buscar-deu.dto";
import { CreateDeuDto } from "../../domain/dtos/deu/crear-deu.dto";
import { UpdateDeuDto } from "../../domain/dtos/deu/update-deu.dto";
import { CustomError } from "../../domain/errors";

export class DeusDataSourceImpl implements DeuDatasource {
    async create(createDeuDto: CreateDeuDto): Promise<Deudor> {
        try {
            const { correlativo } = createDeuDto;
            const dataExist = await prisma.deudor.findFirst({ where: { correlativo } });

            if (dataExist) {
                throw CustomError.badRequest("La Sección Deu ya existe");
            }

            const newDoc = await prisma.deudor.create({ data: createDeuDto as any });
            console.log('Deu creado exitosamente');
            return Deudor.fromObject(newDoc);
        } catch (error) {
            if (error instanceof CustomError) {
                console.error(error.message);
            } else {
                console.error('Error al crear el DEU:', error);
            }
            throw error;
        }
    }

    async getAll(): Promise<Deudor[]> {
        const deuDB = await prisma.deudor.findMany({
            include: {
                empresa: {
                    include: {
                        pais: true
                    }
                },
                tiendas: {
                    include: {
                        ciudad: true
                    }
                }
            }
        });

        return deuDB.map((data: (typeof deuDB)[number]) => Deudor.fromObject({
            ...data,
            empresaId: data.empresaId,
            ciudadId: data.tiendas[0]?.ciudad?.id,
            paisId: data.empresa?.pais?.id
        }));
    }


    async findById(findOneDeuDto: FindOneDeuDto): Promise<Deudor> {
        const { id } = findOneDeuDto;
        const getOneData = await prisma.deudor.findFirst({ where: { id, estaActivo: 'Y' } });

        if (getOneData?.estaActivo === 'N') throw CustomError.badRequest('Datos no disponibles revisar documentos en la DB');
        if (!getOneData) throw CustomError.badRequest('Datos no encontrados o no existen en la db :C');

        return Deudor.fromObject(getOneData);
    }

    async getAllActives(): Promise<Deudor[]> {
        const getData = await prisma.deudor.findMany({ where: { estaActivo: 'Y' } });
        return getData.map((data: (typeof getData)[number]) => Deudor.fromObject(data));
    }

    async getAllInactives(): Promise<Deudor[]> {
        const getData = await prisma.deudor.findMany({ where: { estaActivo: 'N' } });
        return getData.map((data: (typeof getData)[number]) => Deudor.fromObject(data));
    }

    async delete(id: number): Promise<void> {
        const existingDoc = await prisma.deudor.findFirst({ where: { id } });
        if (!existingDoc) {
            throw CustomError.badRequest('Datos no encontrados o no existen en la db');
        }
        if (existingDoc.estaActivo === 'N') {
            throw CustomError.badRequest('Este Deu ya está inactivo');
        }
        await prisma.deudor.update({
            where: { id },
            data: { estaActivo: 'N' }
        });
    }

    async updatedById(updateDeuDto: UpdateDeuDto): Promise<Deudor> {
        const { id, ...updateData } = updateDeuDto;

        const cleanUpdateData: any = {};
        Object.keys(updateData).forEach(key => {
            const keyTyped = key as keyof typeof updateData;
            if (updateData[keyTyped] !== undefined) {
                cleanUpdateData[keyTyped] = updateData[keyTyped];
            }
        });

        const updatedDoc = await prisma.deudor.update({
            where: { id },
            data: cleanUpdateData,
        });

        return Deudor.fromObject(updatedDoc);
    }

    async findByCorrelativoOrNombre(correlativo?: string, nombre?: string): Promise<Deudor[]> {
        let condition: any = {};

        if (correlativo && nombre) {
            condition = {
                OR: [
                    { correlativo: { contains: correlativo, mode: 'insensitive' } },
                    { nombre: { contains: nombre, mode: 'insensitive' } }
                ]
            };
        } else if (correlativo) {
            condition.correlativo = {
                contains: correlativo,
                mode: 'insensitive'
            };
        } else if (nombre) {
            condition.nombre = {
                contains: nombre,
                mode: 'insensitive'
            };
        }

        const results = await prisma.deudor.findMany({ where: condition });

        return results.map((result: (typeof results)[number]) => Deudor.fromObject(result));
    }

    async getPaginated(page: number = 1, limit: number = 10): Promise<{ data: Deudor[], total: number }> {
        const skip = (page - 1) * limit;

        const [total, deus] = await Promise.all([
            prisma.deudor.count(),
            prisma.deudor.findMany({
                skip,
                take: limit,
                orderBy: { id: 'asc' },
                include: {
                    empresa: {
                        include: {
                            pais: true
                        }
                    },
                    tiendas: {
                        include: {
                            ciudad: true
                        }
                    }
                }
            })
        ]);

        const data = deus.map((data: (typeof deus)[number]) => Deudor.fromObject({
            ...data,
            empresaId: data.empresaId,
            ciudadId: data.tiendas[0]?.ciudad?.id,
            paisId: data.empresa?.pais?.id
        }));

        return { data, total };
    }


}
