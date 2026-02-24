import { BulkRemoveAreaDto } from "../../../dtos/produccion/asignarArea/bulk-remove-area.dto";
import { AsignarAreaRepository } from "../../../repositories/produccion/asignarArea.repository";

export class BulkRemoveArea {
    constructor(private readonly repository: AsignarAreaRepository) { }

    async execute(dto: BulkRemoveAreaDto): Promise<number> {
        let result: number;
        try {
            result = await this.repository.bulkRemoveByClassification(dto);
        } catch (error) {
            console.error('Error removing bulk asignaciones:', error);
            throw error;
        }
        return result;
    }
}
