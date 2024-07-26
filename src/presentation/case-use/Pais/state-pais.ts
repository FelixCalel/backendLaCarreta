import { UpdatePaisDto } from "../../../domain/dtos/pais/update.pais";
import { Pais } from "../../../domain/entities/pais.entity";
import { PaisRepository } from "../../../domain/repositories/pais.repository";
import { UpdatePaisUseCase } from "../../../domain/use-case/pais/pais.case";

export class UpdateEstadoPaisCase implements UpdatePaisUseCase {
    constructor(
        private readonly repository: PaisRepository
    ) { }

    execute(dto: UpdatePaisDto): Promise<Pais> {
        return this.repository.updatedById(dto);
    }
}
