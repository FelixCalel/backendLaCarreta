import { CrearPermisoDto } from "../../dtos/permisos/crear-permiso.dto";
import { Permiso } from "../../entities/permisos.entity";
import { permisoRepository } from "../../repositories/permiso.repository";




export interface CreatePermisoUseCase {


    execute( dto: CrearPermisoDto): Promise<Permiso>
}

export class CrearPermiso implements CreatePermisoUseCase {

    constructor(
        private readonly repository: permisoRepository
    ){}
    execute(dto: CrearPermisoDto): Promise<Permiso> {
  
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