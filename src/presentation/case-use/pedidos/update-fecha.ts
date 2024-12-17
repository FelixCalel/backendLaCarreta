import { UpdatePedidosDto } from "../../../domain/dtos/Pedidos/update.pedidos";
import { PedidosRepository } from "../../../domain/repositories/pedidos.repository";


export class UpdateFechaOrdenCase {
  constructor(private readonly pedidosRepository: PedidosRepository) {}

  async execute(updatePedidosDto: UpdatePedidosDto): Promise<void> {
    await this.pedidosRepository.updatedById(updatePedidosDto);
  }
}
