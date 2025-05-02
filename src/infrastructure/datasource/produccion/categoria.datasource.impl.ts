import { PrismaClient } from "@prisma/client";
import { CategoriaDataSource } from "../../../domain/datasources/produccion/categoria.datasource";
import { Categoria } from "../../../domain/entities/produccion/categoria.entities";
const prisma = new PrismaClient();

export class CategoriaDataSourceImpl implements CategoriaDataSource {

    async getAll(): Promise<Categoria[]> {
        
          const disponibles = await prisma.prod_categoria.findMany({
            where: {
              state: true
            }
          });
      
            return disponibles.map(Categoria.fromObject);
    }
    
}

