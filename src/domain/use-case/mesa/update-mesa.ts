import { UpdateMesaDTO } from "../../dtos/mesa/mesa.dto";  
import { MesaRepository } from "../../repositories/mesa.repository";

export class UpdateMesaUseCase {
    constructor(private readonly repository: MesaRepository) {}

    async execute(dto: UpdateMesaDTO, id: number): Promise<boolean | void> {
        try {
            const result = await this.repository.UpdateMesaDTO(dto, id);
            if (result === undefined) {
                throw new Error("No se pudo actualizar la mesa.");
            }
            return result;
        } catch (error) {
            console.error("Error al actualizar la mesa:", error);
            throw new Error("Error al actualizar la mesa.");
        }
    }
}
