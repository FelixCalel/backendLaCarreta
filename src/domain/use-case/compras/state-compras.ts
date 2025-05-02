import { UpdateComprasDto } from "../../dtos/compras/update.compras";
import { Compras } from "../../entities/compras.entity";
import { ComprasRepository } from "../../repositories/compras.repository";
import { UpdateComprasUseCase } from "./compras.case.interface";


export class UpdateEstadoComprasCase implements UpdateComprasUseCase {
    constructor(
        private readonly repository: ComprasRepository
    ) { }

    execute(dto: UpdateComprasDto): Promise<Compras> {
        return this.repository.updatedById(dto);
    }
}
