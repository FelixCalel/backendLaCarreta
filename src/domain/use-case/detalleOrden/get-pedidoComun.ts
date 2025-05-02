// src/application/case-use/detalleOrden/get-common-products-by-user.ts

import { DetalleOrdenRepository } from "../../repositories/detalleOrden.repository";

export class GetCommonProductsByUserCase {
    constructor(private detalleOrdenRepository: DetalleOrdenRepository) {}

    async execute(deudorId: number, pedidoId: number, tiendaId: number) {
        return await this.detalleOrdenRepository.getCommonProductsByDeudorId(deudorId, pedidoId, tiendaId);
    }
}
