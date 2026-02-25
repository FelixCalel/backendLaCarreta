import { PedidoPRespository } from "../../../repositories/produccion/pedidoP.repository";
import { UpdatePedidoProduccionDto } from "../../../dtos/produccion/pedidoProduccion/update-pedido.dto";

export class UpdateMultiplePedidosProduccion {
    constructor(private readonly repository: PedidoPRespository) { }

    async execute(ids: number[], dto: UpdatePedidoProduccionDto): Promise<void> {
        try {
            await this.repository.updateMany(ids, dto);
        } catch (error) {
            console.error("Error al actualizar múltiples pedidos:", error);
            throw error;
        }
    }
}
