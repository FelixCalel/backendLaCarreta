import { Role } from "../../entities/roles.entity";
import { roleRepository } from "../../repositories/role.repository";

export interface ActualizarRoleUseCase {
    execute(id: number, datosActualizar: any): Promise<Role>;
}

export class ActualizarRole implements ActualizarRoleUseCase {
    constructor(
        private readonly repository: roleRepository
    ) {}

    async execute(datosActualizar: any): Promise<Role> {
        const results = this.repository.update(datosActualizar);

        try {
            console.log(results);
            return results as any;
        } catch (error) {
            console.error(error);
            return results as any;
        }
    }
}
