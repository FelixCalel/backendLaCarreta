import { CrearOpcionDto } from "../../dtos/opciones/crear-opcion.dto";
import { Opcion } from "../../entities/opciones.entity";
import { opcionRepository } from "../../repositories/opcion.repository";


export interface CreateOpcionUseCase {


    execute( dto: CrearOpcionDto): Promise<Opcion>
}

export class CrearOpcion implements CreateOpcionUseCase {

    constructor(
        private readonly repository: opcionRepository
    ){}
    execute(dto: CrearOpcionDto): Promise<Opcion> {
  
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