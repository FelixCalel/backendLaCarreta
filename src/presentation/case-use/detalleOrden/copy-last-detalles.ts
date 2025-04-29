import { DetalleOrden } from "../../../domain/entities/DetalleOrden.entity";
import { DetalleOrdenRepository } from "../../../domain/repositories/detalleOrden.repository";
import { CopyLastPedidoDetallesUseCase } from "../../../domain/use-case/detalleOrden/detalleOrden.case";

interface Params {
    pedidoId: number;   // nuevo pedido
    deudorId: number;
    tiendaId: number;
}

export class CopyLastPedidoDetallesCase
    implements CopyLastPedidoDetallesUseCase {
    constructor(private readonly repository: DetalleOrdenRepository) { }

    async execute(params: Params): Promise<DetalleOrden[]> {
        try {
            return await this.repository.copyLastPedidoDetalles(params);
        } catch (error) {
            console.error("Error al copiar detalles del último pedido:", error);
            throw new Error("Error del servidor al copiar los detalles");
        }
    }
}
