import { AsignarAMRepository } from "../../../repositories/produccion/asignarAM.repository";
import { AsignarAreaMesa } from "../../../entities/produccion/asignarAreaMesa.entities";
import { GetAreasAsignadasUseCase } from "./interface";

export class GetAreasAsignadas implements GetAreasAsignadasUseCase {
    constructor(private readonly repository: AsignarAMRepository) {}
  
    async execute(id_area: number): Promise<AsignarAreaMesa[]> {
      return await this.repository.getAllByAreaId(id_area);
    }
}