import { MPSolicitadaRepository } from "../../../repositories/produccion/mpSolicitada.repository";
import { GetMPSolicitadaById } from "./interface";
import { ProdMPSolicitada } from "../../../entities/produccion/mpSolicitada.entities";

export class GetMPSolicitadaByIds implements GetMPSolicitadaById {
  constructor(private readonly repository: MPSolicitadaRepository) {}

  async execute(id: number): Promise<ProdMPSolicitada | null> {
    try {
      const data = await this.repository.getById(id);
      if (!data) {
        throw new Error("Solicitud de MP no encontrada.");
      }
      return ProdMPSolicitada.fromObject(data);
    } catch (error) {
      console.error(`Error al obtener la solicitud de MP con ID ${id}:`, error);
      throw error;
    }
  }
}
