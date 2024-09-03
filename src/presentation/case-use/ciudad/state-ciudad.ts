import { UpdateCiudadDto } from "../../../domain/dtos/ciudad/update.ciudad";
import { Ciudad } from "../../../domain/entities/ciudad.entity";
import { CiudadRepository } from "../../../domain/repositories/ciudad.repository";
import { UpdateCiudadUseCase } from "../../../domain/use-case/ciudad/ciudad.case";

export class UpdateEstadoCiudadCase implements UpdateCiudadUseCase {
    constructor(
        private readonly repository: CiudadRepository
    ) { }

    execute(dto: UpdateCiudadDto): Promise<Ciudad> {
        return this.repository.updatedById(dto);
    }
}
