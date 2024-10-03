import { AsignarRoleOpcionPermiso } from "../../entities/asignar_role_modulo_opcion_permiso.entity";
import { asignarRMOPRepository } from "../../repositories/asignarRMOP.repository";


export interface ActualizarAsignacionRMOPUseCase {
    execute(id: number, datosActualizar: any): Promise<AsignarRoleOpcionPermiso>;
}

export class ActualizarAsignarRMOP implements ActualizarAsignacionRMOPUseCase {
    constructor(
        private readonly repository: asignarRMOPRepository
    ) {}

    async execute(datosActualizar: any): Promise<AsignarRoleOpcionPermiso> {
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