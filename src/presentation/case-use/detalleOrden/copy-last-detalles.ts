import { DetalleOrden } from "../../../domain/entities/DetalleOrden.entity";
import { Pedido } from "../../../domain/entities/pedido.entity";
import { DetalleOrdenRepository } from "../../../domain/repositories/detalleOrden.repository";
import { CopyLastPedidoDetallesUseCase } from "../../../domain/use-case/detalleOrden/detalleOrden.case";

interface Params {
    ciudadId: number;
    deudorId: number;
    tiendaId: number;
    usuarioId: number;
}

type Result = { pedido: Pedido; detalles: DetalleOrden[] };

export class CopyLastPedidoDetallesCase
    implements CopyLastPedidoDetallesUseCase {
    constructor(private readonly repository: DetalleOrdenRepository) { }

    async execute(params: Params): Promise<Result> {
        try {
            return await this.repository.copyLastPedidoDetalles(params);
        } catch (error) {
            console.error("Error al copiar detalles del último pedido:", error);
            throw new Error("Error del servidor al copiar los detalles");
        }
    }
}
