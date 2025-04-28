import { AreaRepository } from "../../../repositories/produccion/area.repository";
import { Area } from "../../../entities/produccion/area.entities";
import { GetAreaUseCase } from "./interface";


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