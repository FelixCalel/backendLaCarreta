import { UpdatePedidosDto } from "../../dtos/Pedidos/update.pedidos";
import { PedidosRepository } from "../../repositories/pedidos.repository";

export class UpdateActivacionPedidoCase {
    constructor(private readonly repository: PedidosRepository) { }

    async execute(dto: UpdatePedidosDto) {
        // Aquí sólo nos importa que el DTO tenga id e isActive
        return this.repository.updatedById(dto);
    }
}
