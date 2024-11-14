import { PedidosRepository } from "../../../domain/repositories/pedidos.repository";
import { DeletePedidosUseCase } from "../../../domain/use-case/pedido/pedido.case";

export class DeletePedidosCase implements DeletePedidosUseCase {
    constructor(
        private readonly repository: PedidosRepository
    ){}

    execute(id: number): Promise<void> {
        return this.repository.delete(id);
    }
}
