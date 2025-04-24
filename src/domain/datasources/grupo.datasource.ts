import { Grupo } from "../entities/grupo.entities";

export abstract class GrupoDataSource {
    abstract getById(id: number): Promise<Grupo | null>;
    abstract getAll(): Promise<Grupo[]>;
}