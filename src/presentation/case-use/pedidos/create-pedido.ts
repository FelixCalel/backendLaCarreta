import { CreatePedidosDto } from "../../../domain/dtos/Pedidos/create-pedido";
import { Pedido } from "../../../domain/entities/pedido.entity";
import { PedidosRepository } from "../../../domain/repositories/pedidos.repository";
import { CreatePedidosUseCase } from "../../../domain/use-case/pedido/pedido.case";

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
