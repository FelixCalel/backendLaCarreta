import { CreateProdPedidoRecetaDto } from "../../../dtos/produccion/pedidoReceta/create-prod-pedido-receta.dto";
import { ProdPedidoReceta } from "../../../entities/produccion/prod-pedido-receta.entity";
import { PedidoRecetaProduccionRepository } from "../../../repositories/produccion/pedido-produccion.repository";

export interface CreatePedidoRecetaUseCase {
    execute(dto: CreateProdPedidoRecetaDto): Promise<ProdPedidoReceta>;
}

export class CreatePedidoRecetaCase implements CreatePedidoRecetaUseCase {
    constructor(
        private readonly repository: PedidoRecetaProduccionRepository
    ) { }

    execute(dto: CreateProdPedidoRecetaDto): Promise<ProdPedidoReceta> {
        return this.repository.create(dto);
    }
}
