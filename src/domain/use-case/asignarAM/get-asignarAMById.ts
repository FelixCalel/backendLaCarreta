import { AsignarAMRepository } from "../../repositories/asignarAM.repository";
import { AsignarAreaMesa } from "../../entities/asignarAreaMesa.entities";

export interface GetAsignarAMUseCase {
    execute(id: number): Promise<AsignarAreaMesa | null>;
}

export class GetAsignarAMById implements GetAsignarAMUseCase {
    constructor(private readonly repository: AsignarAMRepository) {}

    async execute(id: number): Promise<AsignarAreaMesa | null> {
        let result: AsignarAreaMesa | null;
        try {
            result = await this.repository.getById(id);
        } catch (error) {
            console.error('Error fetching Asignar Area Mesa by ID:', error);
            throw error;
        }
        return result;
    }
}