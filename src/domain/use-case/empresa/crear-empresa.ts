
import { CrearEmpresaDto } from "../../dtos/empresas/crear-empresa.dto";
import { Empresa } from "../../entities/empresas.entity";
import { empresaRepository } from "../../repositories/empresa.repository";


export interface CreateEmpresaUseCase {


    execute( dto: CrearEmpresaDto): Promise<Empresa>
}

export class CrearEmpresa implements CreateEmpresaUseCase {

    constructor(
        private readonly repository: empresaRepository
    ){}
    execute(dto: CrearEmpresaDto): Promise<Empresa> {
  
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