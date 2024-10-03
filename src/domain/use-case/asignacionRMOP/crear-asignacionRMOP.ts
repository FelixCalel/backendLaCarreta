import { CrearAsignacionRMOPDto } from "../../dtos/AsignarRoleModuloOpcionesPermisos/crear-asignacionRMOP.dto";
import { AsignarRoleOpcionPermiso } from "../../entities/asignar_role_modulo_opcion_permiso.entity";
import { asignarRMOPRepository } from "../../repositories/asignarRMOP.repository";




export interface CreateAsingacionRMOPUseCase {


    execute( dto: CrearAsignacionRMOPDto): Promise<AsignarRoleOpcionPermiso>
}

export class CrearAsignacionRMOP implements CreateAsingacionRMOPUseCase {

    constructor(
        private readonly repository: asignarRMOPRepository
    ){}
    execute(dto: CrearAsignacionRMOPDto): Promise<AsignarRoleOpcionPermiso> {
  
        const result = this.repository.crear(dto);
        try {
            console.log(result);
            return result 
        } catch (error) {

            console.log(error);

            return result;
        }

        
    }


}