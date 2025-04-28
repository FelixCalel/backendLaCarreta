import { CreateAreaDto } from '../../../dtos/produccion/area/create-area.dto';
import { AreaRepository } from '../../../repositories/produccion/area.repository';
import { Area } from '../../../entities/produccion/area.entities';
import { CreateAreaUseCase } from './interface';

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