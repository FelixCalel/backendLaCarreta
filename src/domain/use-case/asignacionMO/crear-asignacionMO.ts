import { CrearAsignacionMODto } from "../../dtos/AsignarModuloOpciones/crear-asignacionMO.dto";
import { AsignarOpcionModulo } from "../../entities/asignar_opcion_modulo.entity";
import { asignarMORepository } from "../../repositories/asignarMO.repository";





export interface CreateAsingacionMOUseCase {


    execute( dto: CrearAsignacionMODto): Promise<AsignarOpcionModulo>
}

export class CrearAsignacionMO implements CreateAsingacionMOUseCase {

    constructor(
        private readonly repository: asignarMORepository
    ){}
    execute(dto: CrearAsignacionMODto): Promise<AsignarOpcionModulo> {
  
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