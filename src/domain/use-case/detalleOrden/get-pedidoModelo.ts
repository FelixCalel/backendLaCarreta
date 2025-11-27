// src/application/case-use/detalleOrden/get-pedidoModelo.ts

import { DetalleOrdenRepository } from "../../repositories/detalleOrden.repository";

export class GetPedidoModeloByUserCase {
    constructor(private detalleOrdenRepository: DetalleOrdenRepository) { }

    async execute(deudorId: number, pedidoId: number, tiendaId: number) {
        return await this.detalleOrdenRepository.getPedidoModeloByDeudorId(deudorId, pedidoId, tiendaId);
    }
}
