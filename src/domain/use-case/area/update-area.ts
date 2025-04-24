import { UpdateAreaDto } from "../../dtos/area/update-area.dto";
import { AreaRepository } from "../../repositories/area.repository";
import { Area } from "../../entities/area.entities";

export interface UpdateAreaUseCase {
    execute(id: number, dto: UpdateAreaDto): Promise<Area>;
}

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