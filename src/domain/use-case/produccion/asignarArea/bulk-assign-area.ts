import { AsignarAreaRepository } from "../../../repositories/produccion/asignarArea.repository";
import { BulkAssignAreaDto } from "../../../dtos/produccion/asignarArea/bulk-assign-area.dto";

export interface BulkAssignAreaUseCase {
    execute(dto: BulkAssignAreaDto): Promise<number>;
}

export class BulkAssignArea implements BulkAssignAreaUseCase {
    constructor(
        private readonly repository: AsignarAreaRepository
    ) { }

    execute(dto: BulkAssignAreaDto): Promise<number> {
        return this.repository.bulkAssignByClassification(dto);
    }
}
