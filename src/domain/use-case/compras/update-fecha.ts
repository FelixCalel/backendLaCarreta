import { UpdateComprasDto } from "../../dtos/compras/update.compras";
import { ComprasRepository } from "../../repositories/compras.repository";

export class UpdateFechaIngresoCase {
    constructor(private readonly comprasRepository: ComprasRepository) { }

    async execute(updateComprasDto: UpdateComprasDto): Promise<void> {
        await this.comprasRepository.updateFecha(updateComprasDto);
    }
}
