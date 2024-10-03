import { AsignarRoleOpcionPermiso } from "../../entities/asignar_role_modulo_opcion_permiso.entity";
import { asignarRMOPRepository } from "../../repositories/asignarRMOP.repository";


export interface GetAsignacionRMOPUseCase {
    execute(): Promise<AsignarRoleOpcionPermiso[]>;
}

export class GetAsignacionRMOP implements GetAsignacionRMOPUseCase {
    constructor(
        private readonly repository: asignarRMOPRepository
    ) {}

    execute(): Promise<AsignarRoleOpcionPermiso[]> {
        return this.repository.getAll();
    }
}
