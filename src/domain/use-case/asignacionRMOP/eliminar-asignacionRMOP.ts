import { asignarRMOPRepository } from "../../repositories/asignarRMOP.repository";

export interface EliminarAsignacionRMOPUseCase {
    execute(id: number): Promise<void>;
}

export class EliminarAsignacionRMOP implements EliminarAsignacionRMOPUseCase {
    constructor(private readonly repository: asignarRMOPRepository) {}

    async execute(id: number): Promise<void> {
        try {
            await this.repository.eliminar(id);
        } catch (error) {
            const err = error as Error;
            console.error(`Error al eliminar la asignación con ID ${id}:`, err.message);
            throw new Error(`Error al eliminar la asignación con ID ${id}: ${err.message}`);
        }
    }
}
