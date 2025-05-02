import { PedidosRepository } from "../../repositories/pedidos.repository";
import { DeletePedidosUseCase } from "./pedido.case.interface";

export class DeletePedidosCase implements DeletePedidosUseCase {
    constructor(
        private readonly repository: PedidosRepository
    ){}

    execute(id: number): Promise<void> {
        return this.repository.delete(id);
    }
}
