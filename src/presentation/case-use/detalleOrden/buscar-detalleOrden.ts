// En el archivo de casos de uso (use-case)
import { DetalleOrdenRepository } from '../../../domain/repositories/detalleOrden.repository';

export class GetDetallesByPedidoIdCase {
    constructor(private readonly detalleOrdenRepository: DetalleOrdenRepository) {}

    async execute(pedidoId: number) {
        return this.detalleOrdenRepository.getByPedidoId(pedidoId);
    }
}
