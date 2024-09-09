import { UpdateTiendaDto } from "../../../domain/dtos/tienda/update-tienda.dto";
import { Tienda } from "../../../domain/entities/tienda.entity";
import { TiendaRepository } from "../../../domain/repositories/tienda.repository";
import { UpdateTiendaUseCase } from "../../../domain/use-case/tienda/tienda.case";

export class UpdateEstadoTiendaCase implements UpdateTiendaUseCase {
    constructor(
        private readonly repository: TiendaRepository
    ) { }

    execute(dto: UpdateTiendaDto): Promise<Tienda> {
        return this.repository.updatedById(dto);
    }
}
