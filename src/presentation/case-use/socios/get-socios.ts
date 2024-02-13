



import { SocioNegocio } from "@prisma/client";
import { socioRepository } from "../../../domain/repositories/socio.repository";


export interface GetSociosUseCase {

  execute(): Promise<SocioNegocio[]>

}

export class GetSocios implements GetSociosUseCase{

    constructor(
        private readonly repository: socioRepository,
    ){}

    execute(): Promise<SocioNegocio[]>{
       return this.repository.getAll();

    }
    
}