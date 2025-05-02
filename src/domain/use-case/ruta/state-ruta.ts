import { UpdateRutaDto } from "../../dtos/ruta/update-ruta.dto";
import { Ruta } from "../../entities/ruta.entity";
import { RutaRepository } from "../../repositories/ruta.repository";
import { UpdateRutaUseCase } from "./ruta.case.interface";

export class UpdateEstadoRutaCase implements UpdateRutaUseCase {
    constructor(
        private readonly repository: RutaRepository
    ) { }

    execute(dto: UpdateRutaDto): Promise<Ruta> {
        return this.repository.updatedById(dto);
    }
}
