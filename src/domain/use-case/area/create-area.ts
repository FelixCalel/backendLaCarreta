import { CreateAreaDto } from '../../dtos/area/create-area.dto';
import { AreaRepository } from '../../repositories/area.repository';
import { Area } from '../../entities/area.entities';

export interface CreateAreaUseCase {
    execute(dto: CreateAreaDto): Promise<Area>;
}

export class CreateArea implements CreateAreaUseCase {
    constructor(private readonly repository: AreaRepository) {}

    async execute(dto: CreateAreaDto): Promise<Area> {
        let result: Area;
        try {
            result = await this.repository.create(dto);
        } catch (error) {
            console.error(error);
            throw error; 
        }
        return result;
    }
    
}