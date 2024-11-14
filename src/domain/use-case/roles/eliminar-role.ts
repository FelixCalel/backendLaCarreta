
import { roleRepository } from "../../repositories/role.repository";

export interface EliminarRolesUseCase {
    execute(id: number): Promise<void>;
}
 
export class EliminarRoles implements EliminarRolesUseCase {
    constructor(private readonly repository: roleRepository) {}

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
