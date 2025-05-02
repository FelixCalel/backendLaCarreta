import { UpdateCiudadDto } from "../../dtos/ciudad/update.ciudad";
import { Ciudad } from "../../entities/ciudad.entity";
import { CiudadRepository } from "../../repositories/ciudad.repository";
import { UpdateCiudadUseCase } from "./ciudad.case.interface";

export class UpdateEstadoCiudadCase implements UpdateCiudadUseCase {
    constructor(
        private readonly repository: CiudadRepository
    ) { }

    execute(dto: UpdateCiudadDto): Promise<Ciudad> {
        return this.repository.updatedById(dto);
    }
}
