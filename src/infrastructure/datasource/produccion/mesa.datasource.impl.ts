import { PrismaClient } from "@prisma/client";
import { MesaDataSource } from "../../../domain/datasources/produccion/mesa.datasource";
import { Mesa } from "../../../domain/entities/produccion/mesa.entities";
import { prismaClientOptions } from "../../../config/prisma-client-options";
const prisma = new PrismaClient(prismaClientOptions);

export class MesaDataSourceImpl implements MesaDataSource {


    async getAll(): Promise<any[]> {
        try {
            const mesas = await prisma.prod_mesa.findMany();
            return mesas;
        } catch (error) {
            console.error("Error al encontrar mesas: ", error);
            return [];
        }
    }

    async getAllWithoutArea(): Promise<Mesa[]> {
        try {
            const mesas = await prisma.prod_mesa.findMany({
                where: {
                    state: true,
                    areaAsignada: {
                        none: {
                            state: true,
                            area: {
                                state: true,
                            },
                        },
                    }
                },
            });
            return mesas.map((mesa) => Mesa.fromObject(mesa));
        } catch (error) {
            console.error("Error al encontrar mesas sin area: ", error);
            return [];
        }
    }
}

