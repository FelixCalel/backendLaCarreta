import { UpdateRutaDto } from "../../../domain/dtos/ruta/update-ruta.dto";
import { Ruta } from "../../../domain/entities/ruta.entity";
import { RutaRepository } from "../../../domain/repositories/ruta.repository";
import { UpdateRutaUseCase } from "../../../domain/use-case/ruta/ruta.case";

export class UpdateEstadoRutaCase implements UpdateRutaUseCase {
    constructor(
        private readonly repository: RutaRepository
    ) { }

    execute(dto: UpdateRutaDto): Promise<Ruta> {
        return this.repository.updatedById(dto);
    }
}
