import { EmpresaRepository } from "../../../domain/repositories/empresa.repository";
import { DeleteEmpresaUseCase } from "../../../domain/use-case/empresa/empresa.case";


export class DeleteEmpresaCase implements DeleteEmpresaUseCase {
    constructor(
        private readonly repository: EmpresaRepository
    ){}

    execute(id: number): Promise<void> {
        return this.repository.delete(id);
    }
}