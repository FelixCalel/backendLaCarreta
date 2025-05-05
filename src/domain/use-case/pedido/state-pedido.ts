import { UpdatePedidosDto } from "../../dtos/Pedidos/update.pedidos";
import { Pedido } from "../../entities/pedido.entity";
import { PedidosRepository } from "../../repositories/pedidos.repository";
import { UpdatePedidosUseCase } from "./pedido.case.interface";

export class UpdateEstadoPedidosCase implements UpdatePedidosUseCase {
    constructor(
        private readonly repository: PedidosRepository
    ) { }

    execute(dto: UpdatePedidosDto): Promise<Pedido> {
        return this.repository.updatedById(dto);
    }
}
