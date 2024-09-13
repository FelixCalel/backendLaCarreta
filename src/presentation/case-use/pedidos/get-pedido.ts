import { Pedido } from "../../../domain/entities/pedido.entity";
import { PedidosRepository } from "../../../domain/repositories/pedidos.repository";
import { GetAllPedidosUseCase } from "../../../domain/use-case/pedido/pedido.case";

export class GetAllPedidosCase implements GetAllPedidosUseCase {

    constructor(
        private readonly repository: PedidosRepository
    ){}

    execute(): Promise<Pedido[]> {
        return this.repository.getAll();
    }
}
