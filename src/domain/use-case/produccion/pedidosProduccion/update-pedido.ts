import { PedidoProduccion } from "../../../entities/produccion/pedidoP.entities";
import { PedidoPRespository } from "../../../repositories/produccion/pedidoP.repository";
import { UpdatePedidoProduccion } from "./interface";
import { UpdatePedidoProduccionDto } from "../../../dtos/produccion/pedidoProduccion/update-pedido.dto";

export class UpdatePedidosProduccion implements UpdatePedidoProduccion {
  constructor(private readonly repository: PedidoPRespository) {}

  async execute(id: number, dto: UpdatePedidoProduccionDto): Promise<PedidoProduccion> {
    try {
      const updated = await this.repository.update(id, dto);
      return PedidoProduccion.fromObject(updated);
    } catch (error) {
      console.error("Error al actualizar el pedido producción:", error);
      throw error;
    }
  }
}