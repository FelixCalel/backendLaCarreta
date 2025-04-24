import { AreaRepository } from "../../repositories/area.repository";
import { Area } from "../../entities/area.entities";

export interface GetAreaUseCase {
    execute(id: number): Promise<Area | null>;
}

export class GetAreaById implements GetAreaUseCase {
    constructor(private readonly repository: AreaRepository) {}

    async execute(id: number): Promise<Area | null> {
        let result: Area | null;
        try {
            result = await this.repository.getById(id);
        } catch (error) {
            console.error('Error fetching area by ID:', error);
            throw error;
        }
        return result;
    }
}