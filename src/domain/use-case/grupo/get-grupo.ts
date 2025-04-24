import { Grupo } from "../../entities/grupo.entities";
import { GrupoRepository } from "../../repositories/grupo.repository";

export interface GetGrupoUseCase {
    excute(): Promise<Grupo[]>;
}

export class GetGrupo implements GetGrupoUseCase {
    constructor(private readonly repository: GrupoRepository) {}

    async excute(): Promise<Grupo[]> {
        try {
            const grupo = await this.repository.getAll();
            if (!Array.isArray(grupo)) {
                throw new Error("No se encontraron grupo.");
            }
            return grupo.map((grupo) => Grupo.fromObject(grupo));
        } catch (error) {
            console.error("Error al obtener las grupo:", error);
            throw new Error("Error al obtener las grupo.");
        }
    }
}