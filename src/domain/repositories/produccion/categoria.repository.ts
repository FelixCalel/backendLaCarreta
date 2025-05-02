import { Categoria } from "../../entities/produccion/categoria.entities";

export abstract class CategoriaRepository {
    abstract getAll(): Promise<Categoria[]>;
}