import { Categoria } from "../../entities/categoria.entities";
import { CategoriaRepository } from "../../repositories/categoria.repository";

export class GetCategoriaById {
    private readonly repository: CategoriaRepository;

    constructor(repository: CategoriaRepository) {
        this.repository = repository;
    }

    async execute(id: number): Promise<Categoria> {
        try {
            const categoria = await this.repository.getById(id);
            if (!categoria) {
                throw new Error("No se encontró la categoría.");
            }
            return Categoria.fromObject(categoria);
        } catch (error) {
            console.error("Error al obtener la categoría por ID:", error);
            throw new Error("Error al obtener la categoría por ID.");
        }
    }
}