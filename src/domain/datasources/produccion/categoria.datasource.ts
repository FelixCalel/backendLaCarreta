import { Categoria } from "../../entities/produccion/categoria.entities";

export abstract class CategoriaDataSource {
    abstract getAll(): Promise<Categoria[]>;
}