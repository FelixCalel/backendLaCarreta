import { UpdateTipoEstadoDto } from "../../../domain/dtos/tipoEstado/update-tipoEstado.dto";
import { TipoEstado } from "../../../domain/entities/TipoEstado.entity";
import { TipoEstadoRepository } from "../../../domain/repositories/tipoEstado.repository";
import { UpdateTipoEstadoUseCase } from "../../../domain/use-case/tipoEstado/tipoEstado-case";

export class UpdateEstadoTipoEstadoCase implements UpdateTipoEstadoUseCase {
    constructor(
        private readonly repository: TipoEstadoRepository
    ) { }

    execute(dto: UpdateTipoEstadoDto): Promise<TipoEstado> {
        return this.repository.updatedById(dto);
    }
}
