import { prisma } from "../../../data/postgres";
import { AlmacenDatasource } from "../../../domain/datasources/produccion/almacen.datasource";
import { ProdAlmacen } from "../../../domain/entities/produccion/prod-almacen.entity";

export class AlmacenDatasourceImpl implements AlmacenDatasource {
    async getAll(): Promise<ProdAlmacen[]> {
        const rows = await prisma.prod_almacen.findMany();
        return rows.map(ProdAlmacen.fromObject);
    }
}
