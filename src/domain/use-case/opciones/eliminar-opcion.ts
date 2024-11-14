
import { opcionRepository } from "../../repositories/opcion.repository";

export interface EliminarOpcionUseCase {
    execute(id: number): Promise<void>;
}

export class EliminarOpcion implements EliminarOpcionUseCase {
    constructor(private readonly repository: opcionRepository) {}

    async execute(id: number): Promise<void> {
        try {
            await this.repository.eliminar(id);
        } catch (error) {
            const err = error as Error;
            console.error(`Error al eliminar el módulo con ID ${id}:`, err.message);
            throw new Error(`Error al eliminar el módulo con ID ${id}: ${err.message}`);
        }
    }
}
