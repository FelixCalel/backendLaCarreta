import { UpdateTiendaDto } from "../../dtos/tienda/update-tienda.dto";
import { Tienda } from "../../entities/tienda.entity";
import { TiendaRepository } from "../../repositories/tienda.repository";
import { UpdateTiendaUseCase } from "./tienda.case.interface";

export class UpdateEstadoTiendaCase implements UpdateTiendaUseCase {
    constructor(
        private readonly repository: TiendaRepository
    ) { }

    execute(dto: UpdateTiendaDto): Promise<Tienda> {
        return this.repository.updatedById(dto);
    }
}
