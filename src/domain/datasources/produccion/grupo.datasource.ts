import { Grupo } from "../../entities/produccion/grupo.entities";

export abstract class GrupoDataSource {
    abstract getAll(): Promise<Grupo[]>;
}