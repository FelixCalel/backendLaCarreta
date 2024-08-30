import { CreateEmpresaDto } from "../../../domain/dtos/empresas/crear-empresa.dto";
import { Empresa } from "../../../domain/entities/empresa.entity";
import { EmpresaRepository } from "../../../domain/repositories/empresa.repository";
import { CreateEmpresaUseCase } from "../../../domain/use-case/empresa/empresa.case";


export class CreateEmpresaCase implements CreateEmpresaUseCase {
    constructor(
        private readonly repository: EmpresaRepository
    ){}

    execute(dto: CreateEmpresaDto): Promise<Empresa>{
        // console.log(dto);
        const result = this.repository.create(dto);
        try{
            console.log(result);
            return result
        }catch(error){
            console.log("Error del servidor",error);
            return result;
        }
    }

}