import { CreateMesaDTO } from "../../dtos/mesa/mesa.dto";  
import { MesaRepository } from "../../repositories/mesa.repository";

export class CreateMesaUseCase {
    constructor(private readonly repository: MesaRepository) {}

    async execute(dto: CreateMesaDTO): Promise<boolean> {
        return await this.repository.CreateMesaDTO(dto);
    }
}