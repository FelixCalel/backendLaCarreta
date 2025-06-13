import { PedidoProduccion } from "../../../entities/produccion/pedidoP.entities";
import { PedidoPRespository } from "../../../repositories/produccion/pedidoP.repository";
import { GetAllPedidoProduccion } from "./interface";

export class GetAllPedidosProduccion implements GetAllPedidoProduccion {
  constructor(private readonly repository: PedidoPRespository) {}

  async execute(): Promise<PedidoProduccion[]> {
    try {
      const data = await this.repository.getAll();
      if (!Array.isArray(data)) {
        throw new Error("No se encontraron registros.");
      }
      return data.map((p) => PedidoProduccion.fromObject(p));
    } catch (error) {
      console.error("Error al obtener todos los pedidos producción:", error);
      throw error;
    }
  }
}