import { UpdatePedidosDto } from "../../../domain/dtos/Pedidos/update.pedidos";
import { Pedido } from "../../../domain/entities/pedido.entity";
import { PedidosRepository } from "../../../domain/repositories/pedidos.repository";
import { UpdatePedidosUseCase } from "../../../domain/use-case/pedido/pedido.case";

export class UpdateEstadoPedidosCase implements UpdatePedidosUseCase {
    constructor(
        private readonly repository: PedidosRepository
    ) { }

    execute(dto: UpdatePedidosDto): Promise<Pedido> {
        return this.repository.updatedById(dto);
    }
    
}
