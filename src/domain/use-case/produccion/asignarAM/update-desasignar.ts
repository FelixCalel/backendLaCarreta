import { AsignarAMRepository } from "../../../repositories/produccion/asignarAM.repository";
import { AsignarAreaMesa } from "../../../entities/produccion/asignarAreaMesa.entities";
import { DesasignarMesaUseCase } from "./interface";

export class DesasignarMesa implements DesasignarMesaUseCase {
  constructor(private readonly repository: AsignarAMRepository) {}

  async execute(id: number, update_by: number): Promise<AsignarAreaMesa> {
    return await this.repository.desasignar(id, update_by);
  }
}