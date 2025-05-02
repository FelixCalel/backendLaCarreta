import { UpdateEmpresaDto } from "../../dtos/empresas/update-empresa.dto";
import { Empresa } from "../../entities/empresa.entity";
import { EmpresaRepository } from "../../repositories/empresa.repository";
import { UpdateEmpresaUseCase } from "./empresa.interface";

export class UpdateEstadoEmpresaCase implements UpdateEmpresaUseCase {
    constructor(
        private readonly repository: EmpresaRepository
    ) { }

    execute(dto: UpdateEmpresaDto): Promise<Empresa> {
        return this.repository.updatedById(dto);
    }
}
