
import { ActualizarEmpresaDto } from "../../../domain/dtos/empresas/update-empresa.dto";
import { Empresa } from "../../../domain/entities/empresas.entity";
import { empresaRepository } from "../../../domain/repositories/empresa.repository";


export interface UpdateEmpresaCaseUse{

    execute(dto: ActualizarEmpresaDto):  Promise<Empresa>
}

export class  ActualzarEmpresa implements UpdateEmpresaCaseUse {

    constructor(
        private readonly repository: empresaRepository
    ){}

    execute(dto: ActualizarEmpresaDto ): Promise<Empresa>{

        return this.repository.update(dto);
    }
}