import { Categoria } from "../entities/categoria.entities";

export abstract class CategoriaRepository {
    abstract getById(id: number): Promise<Categoria | null>;
    abstract getAll(): Promise<Categoria[]>;
}