// src/application/case-use/detalleOrden/get-common-products-by-user.ts

import { DetalleOrdenRepository } from "../../../domain/repositories/detalleOrden.repository";

export class GetCommonProductsByUserCase {
    constructor(private detalleOrdenRepository: DetalleOrdenRepository) {}

    async execute(usuarioId: number) {
        return await this.detalleOrdenRepository.getCommonProductsByUserId(usuarioId);
    }
}
