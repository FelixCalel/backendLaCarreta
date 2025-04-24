import { Grupo } from "../entities/grupo.entities";

export abstract class GrupoRepository {
    abstract getById(id: number): Promise<Grupo | null>;
    abstract getAll(): Promise<Grupo[]>;
}