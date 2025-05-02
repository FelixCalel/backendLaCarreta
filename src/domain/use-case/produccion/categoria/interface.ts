import { Categoria } from "../../../entities/produccion/categoria.entities";

export interface GetCategoriaUseCase {
    execute(): Promise<Categoria[]>;
}