import { AsignacionArea } from '../../../entities/produccion/asignarArea.entities';
import { AsignarAreaRepository } from '../../../repositories/produccion/asignarArea.repository';
import { UpdateAsignacionAreaDto } from '../../../dtos/produccion/asignarArea/update-AsigArea.dto';
import { UpdateAsignacionAreaUseCase } from './interface';

export class UpdateAsignacionArea implements UpdateAsignacionAreaUseCase {
    constructor(private readonly repository: AsignarAreaRepository) {}

    async execute(id: number, dto: UpdateAsignacionAreaDto): Promise<AsignacionArea> {
        
        if (dto.id_area || dto.productoId ) {
            throw new Error("No se puede actualizar el id_area.");
        }
        return await this.repository.update(id, dto);
    }
}