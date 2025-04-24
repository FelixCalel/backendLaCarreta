import { PrismaClient } from "@prisma/client";
import { CategoriaDataSource } from "../../domain/datasources/categoria.datasource";

const prisma = new PrismaClient();

export class CategoriaDataSourceImpl implements CategoriaDataSource {


    async getById(id: number): Promise<any> {
        return await prisma.prod_categoria.findUnique({
            where: { id: id },
        });
    }

    async getAll(): Promise<any[]> {
        try {
            const categoria = await prisma.prod_categoria.findMany();
            return categoria;
        } catch (error) {
            console.error("Error al encontrar categoría: ", error); 
            return [];
        }
    }
}

