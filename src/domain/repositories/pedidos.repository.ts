import { Pedido } from "../../domain/entities/pedido.entity";
import { CreatePedidosDto } from "../dtos/Pedidos/create-pedido";
import { UpdatePedidosDto } from "../dtos/Pedidos/update.pedidos";

export abstract class PedidosRepository {
  
  abstract getAll(): Promise<Pedido[]>;
  abstract getByEstadoId(estadoId: number): Promise<Pedido[]>;
  abstract create(createPedidosDto: CreatePedidosDto): Promise<Pedido>;
  abstract updatedById(updatePedidosDto: UpdatePedidosDto): Promise<Pedido>;
  abstract updateFecha(updatePedidosDto: UpdatePedidosDto): Promise<Pedido>;
  abstract getById(id: number): Promise<Pedido | null>;
  abstract delete(id: number): Promise<void>;

}
