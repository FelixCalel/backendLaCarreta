import { Categoria } from "../../../entities/produccion/categoria.entities";
import { CategoriaRepository } from "../../../repositories/produccion/categoria.repository";
import { GetCategoriaUseCase } from "./interface";

export class GetCategoria implements GetCategoriaUseCase {
    constructor(private readonly repository: CategoriaRepository) {}

    async execute(): Promise<Categoria[]> {
        try {
            const categoria = await this.repository.getAll();
            return categoria.map((categoria) => Categoria.fromObject(categoria));
        } catch (error) {
            console.error("Error al obtener las categoria:", error);
            throw new Error("Error al obtener las categoria.");
        }
    }
}