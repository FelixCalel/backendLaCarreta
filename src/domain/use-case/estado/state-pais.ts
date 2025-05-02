import { UpdateEstadoDto } from "../../dtos/estado/actualizar.estado.dto";
import { Estado } from "../../entities/estado.entity";
import { EstadoRepository } from "../../repositories/estado.repository";
import { UpdateEstadoUseCase } from "./estado.case.interface";

export class UpdateEstadoPaisCase implements UpdateEstadoUseCase {
    constructor(
        private readonly repository: EstadoRepository
    ) { }

    execute(dto: UpdateEstadoDto): Promise<Estado> {
        return this.repository.updatedById(dto);
    }
}
