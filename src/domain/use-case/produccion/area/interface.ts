import { CreateAreaDto } from "../../../dtos/produccion/area/create-area.dto";
import { UpdateAreaDto } from "../../../dtos/produccion/area/update-area.dto";
import { Area } from "../../../entities/produccion/area.entities";

export interface CreateAreaUseCase {
    execute(dto: CreateAreaDto): Promise<Area>;
}

export interface GetAreaUseCase {
    execute(id: number): Promise<Area | null>;
}

export interface GetAllAreaUseCase {
    execute(): Promise<Area[]>;
}

export interface UpdateAreaUseCase {
    execute(id: number, dto: UpdateAreaDto): Promise<Area>;
}