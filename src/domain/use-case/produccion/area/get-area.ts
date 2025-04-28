import { AreaRepository } from "../../../repositories/produccion/area.repository";
import { Area } from "../../../entities/produccion/area.entities";
import { GetAllAreaUseCase } from "./interface";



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
