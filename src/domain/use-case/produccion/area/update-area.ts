import { UpdateAreaDto } from "../../../dtos/produccion/area/update-area.dto";
import { Area } from "../../../entities/produccion/area.entities";
import { AreaRepository } from "../../../repositories/produccion/area.repository";
import { UpdateAreaUseCase } from "./interface";

export class UpdateArea implements UpdateAreaUseCase {
    constructor(private readonly repository: AreaRepository) {}

    async execute(id: number, dto: UpdateAreaDto): Promise<Area> {
        let result: Area;
        try {
            result = await this.repository.update(id, dto);
        } catch (error) {
            console.error('Error updating area:', error);
            throw error;
        }
        return result;
    }
}