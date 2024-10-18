import { AsignarRMOPRepositoryImpl } from "../../../infrastructure/repositories/asignarRMOP.repository.impl";
import { AsignarRoleOpcionPermiso } from "../../entities/asignar_role_modulo_opcion_permiso.entity";
import { asignarRMOPRepository } from "../../repositories/asignarRMOP.repository";




export interface GetAsignacionPermisoRMOPUseCase {
    execute(id: number): Promise<AsignarRoleOpcionPermiso[]>;
}

export class GetAsignacionPermisoRMOP implements GetAsignacionPermisoRMOPUseCase {
    constructor(
        private readonly repository: AsignarRMOPRepositoryImpl
    ) {}

    execute(id: number): Promise<AsignarRoleOpcionPermiso[]> {
        return this.repository.getAsignacionPermisosRMOP(id);
    }
}