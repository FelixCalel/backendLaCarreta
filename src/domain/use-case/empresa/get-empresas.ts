import { Empresa } from "../../entities/empresa.entity";
import { EmpresaRepository } from "../../repositories/empresa.repository";
import { GetAllEmpresaUseCase } from "./empresa.case.interface";


export class GetAllEmpresaCase implements GetAllEmpresaUseCase {

    constructor(
        private readonly repository: EmpresaRepository
    ){}

    execute(): Promise<Empresa[]> {
        return this.repository.getAll()
    }
}