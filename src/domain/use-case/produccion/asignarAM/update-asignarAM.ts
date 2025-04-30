import { AsignarAMRepository } from "../../../repositories/produccion/asignarAM.repository";
import { AsignarAreaMesa } from "../../../entities/produccion/asignarAreaMesa.entities";
import { UpdateAsignarAMDto } from "../../../dtos/produccion/asignarAreaMesa/update-AM.dto";
import { UpdateAsignarAMUseCase } from "./interface";

export class UpdateAsignarAM implements UpdateAsignarAMUseCase {
    constructor(private readonly repository: AsignarAMRepository) {}

    async execute(id: number, dto: UpdateAsignarAMDto): Promise<AsignarAreaMesa> {
        return await this.repository.update(id, dto);
    }
}