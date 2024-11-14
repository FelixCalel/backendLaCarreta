import { AsignarRMOPRepositoryImpl } from "../../../infrastructure/repositories/asignarRMOP.repository.impl";
import { AsignarRoleOpcionPermiso } from "../../entities/asignar_role_modulo_opcion_permiso.entity";


export interface GetAsignacionRMOPUseCase {
    execute(): Promise<AsignarRoleOpcionPermiso[]>;
}

export class GetAsignacionRMOP implements GetAsignacionRMOPUseCase {
    constructor(
        private readonly repository: AsignarRMOPRepositoryImpl
    ) {}

    execute(): Promise<AsignarRoleOpcionPermiso[]> {
        return this.repository.getAll();
    }
}
