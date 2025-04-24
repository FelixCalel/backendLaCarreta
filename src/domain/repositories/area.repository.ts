import { CreateAreaDto } from "../dtos/area/create-area.dto";
import { UpdateAreaDto } from "../dtos/area/update-area.dto";
import { Area } from "../entities/area.entities";

export abstract class AreaRepository {
    abstract create(area: CreateAreaDto): Promise<Area>;
    abstract update(id: number, area: UpdateAreaDto): Promise<Area>;
    abstract getById(id: number): Promise<Area>;
    abstract getAll(): Promise<Area[]>;
}