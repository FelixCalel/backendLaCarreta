import { Empresa } from "../../../domain/entities/empresa.entity";
import { EmpresaRepository } from "../../../domain/repositories/empresa.repository";
import { GetAllEmpresaUseCase } from "../../../domain/use-case/empresa/empresa.case";


export class GetAllEmpresaCase implements GetAllEmpresaUseCase {

    constructor(
        private readonly repository: EmpresaRepository
    ){}

    execute(): Promise<Empresa[]> {
        return this.repository.getAll()
    }
}