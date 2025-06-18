import { PedidoProduccion } from "../../../entities/produccion/pedidoP.entities";
import { PedidoPRespository } from "../../../repositories/produccion/pedidoP.repository";
import { GetPedidoProduccionById } from "./interface";


export class GetPedidoProduccionByPedidoId implements GetPedidoProduccionById {
  constructor(private readonly repository: PedidoPRespository) {}

  async execute(pedidoId: number): Promise<PedidoProduccion | null> {
    try {
      if (!pedidoId || isNaN(pedidoId)) {
        throw new Error("ID de pedido inválido");
      }

      const data = await this.repository.getById(pedidoId);
      if (!data) return null;
      return PedidoProduccion.fromObject(data);
    } catch (error) {
      console.error(`Error al obtener pedidos producción del pedido ${pedidoId}:`, error);
      throw error;
    }
  }
}