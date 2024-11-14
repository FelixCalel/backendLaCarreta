
import { CrearModuloDto } from "../../dtos/modulos/crear-modulo.dto";
import { Modulo } from "../../entities/modulos.entity";
import { moduloRepository } from "../../repositories/modulo.repository";



export interface CreateModuloUseCase {


    execute( dto: CrearModuloDto): Promise<Modulo>
}

export class CrearModulo implements CreateModuloUseCase {

    constructor(
        private readonly repository: moduloRepository
    ){}
    execute(dto: CrearModuloDto): Promise<Modulo> {
  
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