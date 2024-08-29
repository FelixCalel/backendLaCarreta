import { UpdateEstadoDto } from "../../../domain/dtos/estado/actualizar.estado.dto";
import { Estado } from "../../../domain/entities/estado.entity";
import { EstadoRepository } from "../../../domain/repositories/estado.repository";
import { UpdateEstadoUseCase } from "../../../domain/use-case/estado/estado.case";

export class UpdateEstadoPaisCase implements UpdateEstadoUseCase {
    constructor(
        private readonly repository: EstadoRepository
    ) { }

    execute(dto: UpdateEstadoDto): Promise<Estado> {
        return this.repository.updatedById(dto);
    }
}
