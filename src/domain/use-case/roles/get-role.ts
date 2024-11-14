
import { Role } from "../../entities/roles.entity";
import { roleRepository } from "../../repositories/role.repository";




export interface GetRoleUseCase {
    execute(): Promise<Role[]>;
}

export class GetRole implements GetRoleUseCase {
    constructor(
        private readonly repository: roleRepository
    ) {}

    execute(): Promise<Role[]> {
        return this.repository.getAll();
    }
}
