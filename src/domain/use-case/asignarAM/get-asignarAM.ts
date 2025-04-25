import { AsignarAMRepository } from "../../repositories/asignarAM.repository";
import { AsignarAreaMesa } from "../../entities/asignarAreaMesa.entities";

export interface GetAsignarAMUseCase {
    execute(): Promise<AsignarAreaMesa[]>;
}

export class GetAsignarAM implements GetAsignarAMUseCase {
    constructor(private readonly repository: AsignarAMRepository) {}

    async execute(): Promise<AsignarAreaMesa[]> {
        let result: AsignarAreaMesa[];
        try {
            result = await this.repository.getAll();
        } catch (error) {
            console.error('Error fetching Asignar Area Mesa:', error);
            throw error;
        }
        return result;
    }
}