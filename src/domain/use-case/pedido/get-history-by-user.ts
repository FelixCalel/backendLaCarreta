import { Pedido } from "../../entities/pedido.entity";
import { PedidosRepository } from "../../repositories/pedidos.repository";

export interface GetHistoryByUserUseCase {
    execute(userId: number, roleId: number, status?: number, page?: number, limit?: number, filters?: any): Promise<{ data: Pedido[]; total: number }>;
}

export class GetHistoryByUser implements GetHistoryByUserUseCase {
    constructor(
        private readonly repository: PedidosRepository,
    ) { }

    public async execute(userId: number, roleId: number, status?: number, page?: number, limit?: number, filters?: any): Promise<{ data: Pedido[], total: number }> {
        return this.repository.getHistoryByUser(userId, roleId, status, page, limit, filters);
    }
}
