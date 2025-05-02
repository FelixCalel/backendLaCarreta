import { UpdateTipoEstadoDto } from "../../dtos/tipoEstado/update-tipoEstado.dto";
import { TipoEstado } from "../../entities/TipoEstado.entity";
import { TipoEstadoRepository } from "../../repositories/tipoEstado.repository";
import { UpdateTipoEstadoUseCase } from "./tipoEstado-case.interface";

export class UpdateEstadoTipoEstadoCase implements UpdateTipoEstadoUseCase {
    constructor(
        private readonly repository: TipoEstadoRepository
    ) { }

    execute(dto: UpdateTipoEstadoDto): Promise<TipoEstado> {
        return this.repository.updatedById(dto);
    }
}
