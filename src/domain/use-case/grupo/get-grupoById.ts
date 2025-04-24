import { Grupo } from "../../entities/grupo.entities";
import { GrupoRepository } from "../../repositories/grupo.repository";

export class GetGrupoById {
    private readonly repository: GrupoRepository;

    constructor(repository: GrupoRepository) {
        this.repository = repository;
    }

    async execute(id: number): Promise<Grupo> {
        try {
            const grupo = await this.repository.getById(id);
            if (!grupo) {
                throw new Error("No se encontró la Grupo.");
            }
            return Grupo.fromObject(grupo);
        } catch (error) {
            console.error("Error al obtener la Grupo por ID:", error);
            throw new Error("Error al obtener la Grupo por ID.");
        }
    }
}