
import { moduloRepository } from "../../repositories/modulo.repository";

export interface EliminarModuloUseCase {
    execute(id: number): Promise<void>;
}

export class EliminarModulo implements EliminarModuloUseCase {
    constructor(private readonly repository: moduloRepository) {}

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
