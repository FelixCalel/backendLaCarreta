import { PrismaClient } from "@prisma/client";
import { GrupoDataSource } from "../../../domain/datasources/produccion/grupo.datasource";
import { Grupo } from "../../../domain/entities/produccion/grupo.entities";
const prisma = new PrismaClient();

export class GrupoDataSourceImpl implements GrupoDataSource {
    async getAll(): Promise<Grupo[]> {
        const disponibles = await prisma.prod_grupo.findMany({
            where: {
                state: true
            }
        });
        return disponibles.map(Grupo.fromObject);
    }
}