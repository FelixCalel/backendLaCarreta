import { AsignarAMRepository } from "../../repositories/asignarAM.repository";
import { AsignarAreaMesa } from "../../entities/asignarAreaMesa.entities";
import { UpdateAsignarAMDto } from "../../dtos/asignarAreaMesa/update-AM.dto";

export interface UpdateAsignarAMUseCase {
    execute(id: number, asignarAM: UpdateAsignarAMDto): Promise<AsignarAreaMesa>;
}

export class UpdateAsignarAM implements UpdateAsignarAMUseCase {
    constructor(private readonly repository: AsignarAMRepository) {}

    async execute(id: number, asignarAM: UpdateAsignarAMDto): Promise<AsignarAreaMesa> {
        let result: AsignarAreaMesa;
        try {
            result = await this.repository.update(id, asignarAM);
        } catch (error) {
            console.error('Error updating Asignar Area Mesa:', error);
            throw error;
        }
        return result;
    }
}