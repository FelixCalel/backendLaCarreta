import { CreateAsignarAMDto } from '../../../dtos/produccion/asignarAreaMesa/create-AM.dto';
import { AsignarAreaMesa } from '../../../entities/produccion/asignarAreaMesa.entities';
import { AsignarAMRepository } from '../../../repositories/produccion/asignarAM.repository';
import { CreateAsignarAMUseCase } from './interface';

export class CreateAsignarAM implements CreateAsignarAMUseCase {
    constructor(private readonly repository: AsignarAMRepository) {}

    async execute(dto: CreateAsignarAMDto): Promise<AsignarAreaMesa> {
        const alreadyAssigned = await this.repository.existsMesaAsignada(dto.id_mesa);
        if (alreadyAssigned) throw new Error("La mesa ya está asignada a otra área");
        return await this.repository.create(dto);
    }
}