import { AlmacenDatasource } from "../../../domain/datasources/produccion/almacen.datasource";
import { ProdAlmacen } from "../../../domain/entities/produccion/prod-almacen.entity";
import { AlmacenRepository } from "../../../domain/repositories/produccion/almacen.repository";

export class AlmacenRepositoryImpl implements AlmacenRepository {
    constructor(private readonly datasource: AlmacenDatasource) { }

    getAll(): Promise<ProdAlmacen[]> {
        return this.datasource.getAll();
    }
}
