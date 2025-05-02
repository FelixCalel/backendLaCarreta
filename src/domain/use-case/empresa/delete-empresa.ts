import { EmpresaRepository } from "../../repositories/empresa.repository";
import { DeleteEmpresaUseCase } from "./empresa.case.interface";


export class DeleteEmpresaCase implements DeleteEmpresaUseCase {
    constructor(
        private readonly repository: EmpresaRepository
    ){}

    execute(id: number): Promise<void> {
        return this.repository.delete(id);
    }
}