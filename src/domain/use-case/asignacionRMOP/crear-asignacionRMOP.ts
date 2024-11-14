import { CrearAsignacionRMOPDto } from "../../dtos/AsignarRoleModuloOpcionesPermisos/crear-asignacionRMOP.dto";
import { AsignarRoleOpcionPermiso } from "../../entities/asignar_role_modulo_opcion_permiso.entity";
import { asignarRMOPRepository } from "../../repositories/asignarRMOP.repository";

export interface CreateAsignacionRMOPUseCase {
    execute(dto: CrearAsignacionRMOPDto): Promise<AsignarRoleOpcionPermiso>;
}

export class CrearAsignacionRMOP implements CreateAsignacionRMOPUseCase {

    constructor(
        private readonly repository: asignarRMOPRepository
    ) {}

    async execute(dto: CrearAsignacionRMOPDto): Promise<AsignarRoleOpcionPermiso> {
        try {
            const result = await this.repository.crear(dto);
            console.log(result);
            return result;
        } catch (error) {
            const err = error as Error;
            console.error('Error al crear la asignación:', err.message);
            throw new Error(`Error al crear la asignación: ${err.message}`);
        }
    }
}
