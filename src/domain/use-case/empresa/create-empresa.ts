import { CreateEmpresaDto } from "../../dtos/empresas/crear-empresa.dto";
import { Empresa } from "../../entities/empresa.entity";
import { EmpresaRepository } from "../../repositories/empresa.repository";
import { CreateEmpresaUseCase } from "./empresa.case.interface";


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