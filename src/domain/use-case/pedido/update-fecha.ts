import { UpdatePedidosDto } from "../../dtos/Pedidos/update.pedidos";
import { PedidosRepository } from "../../repositories/pedidos.repository";


export class UpdateFechaOrdenCase {
  constructor(private readonly pedidosRepository: PedidosRepository) {}

  async execute(updatePedidosDto: UpdatePedidosDto): Promise<void> {
    await this.pedidosRepository.updateFecha(updatePedidosDto);
  }
}
