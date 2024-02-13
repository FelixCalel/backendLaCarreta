import { SocioNegocio } from "@prisma/client";
import { socioRepository } from "../../../domain/repositories/socio.repository";
import { ActualizarSocioDto } from "../../../domain/dtos/socios/update-socio.dto";


export interface UpdateSocioCaseUse{

    execute(dto: ActualizarSocioDto):  Promise<SocioNegocio>
}

export class  ActualzarSocio implements UpdateSocioCaseUse {

    constructor(
        private readonly repository: socioRepository
    ){}

    execute(dto: ActualizarSocioDto ): Promise<SocioNegocio>{

        return this.repository.update(dto);
    }
}