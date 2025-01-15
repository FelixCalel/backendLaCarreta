import { UpdateComprasDto } from "../../../domain/dtos/compras/update.compras";
import { Compras } from "../../../domain/entities/compras.entity";
import { ComprasRepository } from "../../../domain/repositories/compras.repository";
import { UpdateComprasUseCase } from "../../../domain/use-case/compras/compras.case";


export class UpdateEstadoComprasCase implements UpdateComprasUseCase {
    constructor(
        private readonly repository: ComprasRepository
    ) { }

    execute(dto: UpdateComprasDto): Promise<Compras> {
        return this.repository.updatedById(dto);
    }
}
