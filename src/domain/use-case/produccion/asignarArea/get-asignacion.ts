import { AsignacionArea } from "../../../entities/produccion/asignarArea.entities";
import { AsignarAreaRepository } from "../../../repositories/produccion/asignarArea.repository";
import { GetAsignacionAreaByAreaUseCase } from "./interface";

export class GetAsignacionAreaByArea implements GetAsignacionAreaByAreaUseCase {
    constructor(private readonly repository: AsignarAreaRepository) {}

    async execute(id_area: number): Promise<AsignacionArea[]> {
        let result: AsignacionArea[];
        try {
            result = await this.repository.getAllByAreaId(id_area);
        } catch (error) {
            console.error('Error getting all asignaciones by area id:', error);
            throw error;
        }
        return result;
    }
}