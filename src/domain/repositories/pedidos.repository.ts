import { Pedido } from "../../domain/entities/pedido.entity";
import { CreatePedidosDto } from "../dtos/Pedidos/create-pedido";
import { UpdatePedidosDto } from "../dtos/Pedidos/update.pedidos";

export abstract class PedidosRepository {

  abstract getAll(): Promise<Pedido[]>;
  abstract getByEstadoId(estadoId: number, page?: number, limit?: number): Promise<{ data: Pedido[], total: number }>;
  abstract create(createPedidosDto: CreatePedidosDto): Promise<Pedido>;
  abstract updatedById(updatePedidosDto: UpdatePedidosDto): Promise<Pedido>;
  abstract updateFecha(updatePedidosDto: UpdatePedidosDto): Promise<Pedido>;
  abstract getById(id: number): Promise<Pedido | null>;
  abstract delete(id: number): Promise<void>;
  abstract getHistoryByUser(userId: number, roleId: number, status?: number, page?: number, limit?: number, filters?: any): Promise<{ data: Pedido[], total: number }>;
  abstract getHistoryFilters(userId: number, roleId: number): Promise<{ tiendas: string[], deudores: string[], usuarios: string[] }>;

}
