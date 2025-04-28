import { CreateAreaDto } from "../../dtos/produccion/area/create-area.dto";
import { UpdateAreaDto } from "../../dtos/produccion/area/update-area.dto";
import { Area } from "../../entities/produccion/area.entities";

export abstract class AreaRepository {
    abstract create(area: CreateAreaDto): Promise<Area>;
    abstract update(id: number, area: UpdateAreaDto): Promise<Area>;
    abstract getById(id: number): Promise<Area>;
    abstract getAll(): Promise<Area[]>;
}