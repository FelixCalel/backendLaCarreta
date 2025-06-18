import { MPSolicitadaRepository } from "../../../repositories/produccion/mpSolicitada.repository";
import { GetAllMPSolicitada } from "./interface";
import { ProdMPSolicitada } from "../../../entities/produccion/mpSolicitada.entities";

export class GetAllMPSolicitadas implements GetAllMPSolicitada {
  constructor(private readonly repository: MPSolicitadaRepository) {}

  async execute(): Promise<ProdMPSolicitada[]> {
    try {
      const data = await this.repository.getAll();
      if (!Array.isArray(data)) {
        throw new Error("No se encontraron registros.");
      }
      return data.map((mp) => ProdMPSolicitada.fromObject(mp));
    } catch (error) {
      console.error("Error al obtener todas las solicitudes de MP:", error);
      throw error;
    }
  }
}
