import { Grupo } from "../../entities/produccion/grupo.entities";

export abstract class GrupoRepository {
        abstract getAll(): Promise<Grupo[]>;
}