import { GrupoRepository } from "../../../domain/repositories/produccion/grupo.repository";
import { Grupo } from "../../../domain/entities/produccion/grupo.entities";
import { GrupoDataSourceImpl } from "../../datasource/produccion/grupo.datasource.impl";

export class GrupoRepositoryImpl implements GrupoRepository {
    constructor(private readonly grupoDataSource: GrupoDataSourceImpl) {}   

    async getAll(): Promise<Grupo[]> {
        const grupos = await this.grupoDataSource.getAll();
        return grupos.map(Grupo.fromObject);
    }
}