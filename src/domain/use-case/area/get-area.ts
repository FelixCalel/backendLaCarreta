import { AreaRepository } from "../../repositories/area.repository";
import { Area } from "../../entities/area.entities";

export interface GetAllAreaUseCase {
    execute(): Promise<Area[]>;
}

export class GetAllAreas implements GetAllAreaUseCase {
    constructor(private readonly repository: AreaRepository) {}

    async execute(): Promise<Area[]> {
        let result: Area[];
        try {
            result = await this.repository.getAll();
        } catch (error) {
            console.error('Error getting all areas:', error);
            throw error;
        }
        return result;
    }
}