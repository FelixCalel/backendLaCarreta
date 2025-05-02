
import { FindOnePedidosDto } from "../../dtos/Pedidos/buscar-pedido";
import { CreatePedidosDto } from "../../dtos/Pedidos/create-pedido";
import { UpdatePedidosDto } from "../../dtos/Pedidos/update.pedidos";
import { Pedido } from "../../entities/pedido.entity";

export interface CreatePedidosUseCase {
    execute(dto: CreatePedidosDto): Promise<Pedido>;
}

export interface GetAllPedidosUseCase {
    execute(): Promise<Pedido[]>;
}

export interface GetPedidosUseCase {
    execute(dto: FindOnePedidosDto): Promise<Pedido | undefined>;
}

export interface UpdatePedidosUseCase {
    execute(dto: UpdatePedidosDto): Promise<Pedido>;
}

export interface DeletePedidosUseCase {
    execute(id: number): Promise<void>;
}
