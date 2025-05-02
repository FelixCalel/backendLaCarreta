import { CreatePedidosDto } from "../../dtos/Pedidos/create-pedido";
import { Pedido } from "../../entities/pedido.entity";
import { PedidosRepository } from "../../repositories/pedidos.repository";
import { CreatePedidosUseCase } from "./pedido.case.interface";

export class CreatePedidosCase implements CreatePedidosUseCase {
    constructor(
        private readonly repository: PedidosRepository
    ){}

    execute(dto: CreatePedidosDto): Promise<Pedido> {
        const result = this.repository.create(dto);
        try {
            console.log(result);
            return result;
        } catch (error) {
            console.log("Error del servidor", error);
            return result;
        }
    }
}
