import { CreateAsignarAMDto } from '../../dtos/asignarAreaMesa/create-AM.dto';
import { AsignarAreaMesa } from '../../entities/asignarAreaMesa.entities';
import { AsignarAMRepository } from '../../repositories/asignarAM.repository';

export interface CreateAsignarAMUseCase {
    execute(dto: CreateAsignarAMDto): Promise<AsignarAreaMesa>;
}

export class CreateAsignarAM implements CreateAsignarAMUseCase {
    constructor(private readonly repository: AsignarAMRepository) {}

    async execute(dto: CreateAsignarAMDto): Promise<AsignarAreaMesa> {
        let result: AsignarAreaMesa;
        try {
            result = await this.repository.create(dto);
        } catch (error) {
            console.error('Error creating Asignar Area Mesa:', error);
            throw error;
        }
        return result;
    }
}