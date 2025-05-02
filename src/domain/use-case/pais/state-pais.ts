import { UpdatePaisDto } from "../../dtos/pais/update.pais";
import { Pais } from "../../entities/pais.entity";
import { PaisRepository } from "../../repositories/pais.repository";
import { UpdatePaisUseCase } from "./pais.case.interface";

export class UpdateEstadoPaisCase implements UpdatePaisUseCase {
    constructor(
        private readonly repository: PaisRepository
    ) { }

    execute(dto: UpdatePaisDto): Promise<Pais> {
        return this.repository.updatedById(dto);
    }
}
