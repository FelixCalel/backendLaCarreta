

import { PedidosDatasource } from "../../domain/datasources/pedidos.datasource";
import { CreatePedidosDto } from "../../domain/dtos/Pedidos/create-pedido";
import { UpdatePedidosDto } from "../../domain/dtos/Pedidos/update.pedidos";
import { Pedido } from "../../domain/entities/pedido.entity";
import { PedidosRepository } from "../../domain/repositories/pedidos.repository";


export class PedidosRepositoryImpl implements PedidosRepository {
    constructor(private readonly datasource: PedidosDatasource) { }

    getAll(): Promise<Pedido[]> {
        return this.datasource.getAll();
    }

    getByEstadoId(estadoId: number, page?: number, limit?: number): Promise<{ data: Pedido[], total: number }> {
        return this.datasource.getByEstadoId(estadoId, page, limit);
    }

    async create(createPedidosDto: CreatePedidosDto): Promise<Pedido> {
        return await this.datasource.create(createPedidosDto);
    }

    updatedById(updatePedidosDto: UpdatePedidosDto): Promise<Pedido> {
        return this.datasource.updatedById(updatePedidosDto);
    }
    updateFecha(updatePedidosDto: UpdatePedidosDto): Promise<Pedido> {
        return this.datasource.updateFecha(updatePedidosDto);
    }

    async getById(id: number): Promise<Pedido | null> {
        return await this.datasource.getById(id);
    }

    async delete(id: number): Promise<void> {
        return this.datasource.delete(id);
    }
    async getHistoryByUser(userId: number, roleId: number, status?: number, page?: number, limit?: number, filters?: any): Promise<{ data: Pedido[]; total: number; }> {
        return this.datasource.getHistoryByUser(userId, roleId, status, page, limit, filters);
    }
    getHistoryFilters(userId: number, roleId: number): Promise<{ tiendas: string[]; deudores: string[]; usuarios: string[]; }> {
        return this.datasource.getHistoryFilters(userId, roleId);
    }
}
