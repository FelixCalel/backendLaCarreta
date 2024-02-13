import { SocioNegocio } from "@prisma/client";
import { socioRepository } from "../../repositories/socio.repository";
import { CrearSocioDto } from "../../dtos/socios/crear-socio.dto";



export interface CreateCocioUseCase {


    execute( dto: CrearSocioDto): Promise<SocioNegocio>
}

export class CrearSocio implements CreateCocioUseCase {

    constructor(
        private readonly repository: socioRepository
    ){}
    execute(dto: CrearSocioDto): Promise<SocioNegocio> {
  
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