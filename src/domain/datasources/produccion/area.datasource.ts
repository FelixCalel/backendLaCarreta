import { Area } from "../../entities/produccion/area.entities";
import { CreateAreaDto } from "../../dtos/produccion/area/create-area.dto";
import { UpdateAreaDto } from "../../dtos/produccion/area/update-area.dto";

export abstract class AreaDataSource {
    abstract create(area: CreateAreaDto): Promise<Area>;
    abstract update(id: number, area: UpdateAreaDto): Promise<Area>;
    abstract getById(id: number): Promise<Area | null>;
    abstract getAll(): Promise<Area[]>;
}