import { UpdateEmpresaDto } from "../../../domain/dtos/empresas/update-empresa.dto";
import { Empresa } from "../../../domain/entities/empresa.entity";
import { EmpresaRepository } from "../../../domain/repositories/empresa.repository";
import { UpdateEmpresaUseCase } from "../../../domain/use-case/empresa/empresa.case";

export class UpdateEstadoEmpresaCase implements UpdateEmpresaUseCase {
    constructor(
        private readonly repository: EmpresaRepository
    ) { }

    execute(dto: UpdateEmpresaDto): Promise<Empresa> {
        return this.repository.updatedById(dto);
    }
}
