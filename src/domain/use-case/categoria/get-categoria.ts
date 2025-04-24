import { Categoria } from "../../entities/categoria.entities";
import { CategoriaRepository } from "../../repositories/categoria.repository";

export interface GetCategoriaUseCase {
    excute(): Promise<Categoria[]>;
}

export class GetCategoria implements GetCategoriaUseCase {
    constructor(private readonly repository: CategoriaRepository) {}

    async excute(): Promise<Categoria[]> {
        try {
            const categoria = await this.repository.getAll();
            if (!Array.isArray(categoria)) {
                throw new Error("No se encontraron categoria.");
            }
            return categoria.map((categoria) => Categoria.fromObject(categoria));
        } catch (error) {
            console.error("Error al obtener las categoria:", error);
            throw new Error("Error al obtener las categoria.");
        }
    }
}