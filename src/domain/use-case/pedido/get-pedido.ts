import { Pedido } from "../../entities/pedido.entity";
import { PedidosRepository } from "../../repositories/pedidos.repository";
import { GetAllPedidosUseCase } from "./pedido.case.interface";

export class GetAllPedidosCase implements GetAllPedidosUseCase {

    constructor(
        private readonly repository: PedidosRepository
    ){}

    execute(): Promise<Pedido[]> {
        return this.repository.getAll();
    }
}
