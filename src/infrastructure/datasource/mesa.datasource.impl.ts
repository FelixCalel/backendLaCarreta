import { PrismaClient } from "@prisma/client";
import { MesaDataSource } from "../../domain/datasources/mesa.datasource";
import { CreateMesaDTO, UpdateMesaDTO } from "../../domain/dtos/mesa/mesa.dto";

const prisma = new PrismaClient();

export class MesaDataSourceImpl implements MesaDataSource {
    async create(dto: CreateMesaDTO): Promise<boolean> {
        try {
            await prisma.prod_mesa.create({
                data: {
                    ...dto},
            });
            return true;
        } catch (error) {
            console.error("Error creating mesa:", error);
            return false;
        }
    }

    async update(dto: UpdateMesaDTO, id: number): Promise<boolean | void> {
        try {
            await prisma.prod_mesa.update({
                where: { id: id },
                data: dto,
            });
            return true;
        } catch (error) {
            console.error("Error updating mesa:", error);
            return false;
        }
    }

    async getById(id: number): Promise<any> {
        return await prisma.prod_mesa.findUnique({
            where: { id: id },
        });
    }

    async getAll(): Promise<any[]> {
        try {
            const mesas = await prisma.prod_mesa.findMany();
            return mesas;
        } catch (error) {
            console.error("Error al encontrar mesas: ", error); 
            return [];
        }
    }
}

