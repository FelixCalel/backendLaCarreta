import { PrismaClient } from "@prisma/client";
import { GrupoDataSource } from "../../domain/datasources/grupo.datasource";

const prisma = new PrismaClient();

export class GrupoDataSourceImpl implements GrupoDataSource {


    async getById(id: number): Promise<any> {
        return await prisma.prod_grupo.findUnique({
            where: { id: id },
        });
    }

    async getAll(): Promise<any[]> {
        try {
            const grupo = await prisma.prod_grupo.findMany();
            return grupo;
        } catch (error) {
            console.error("Error al encontrar grupo: ", error); 
            return [];
        }
    }
}

