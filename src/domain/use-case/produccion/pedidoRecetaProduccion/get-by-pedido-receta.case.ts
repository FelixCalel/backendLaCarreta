import { FindOneProdPedidoRecetaDto } from '../../../dtos/produccion/pedidoReceta/find-one-prod-pedido-receta.dto';
import { ProdPedidoReceta } from '../../../entities/produccion/prod-pedido-receta.entity';
import { PedidoRecetaProduccionRepository } from '../../../repositories/produccion/pedido-produccion.repository';

export class GetByPedidoRecetaCase {
    constructor(private readonly repo: PedidoRecetaProduccionRepository) { }

    execute(dto: FindOneProdPedidoRecetaDto): Promise<ProdPedidoReceta[]> {
        return this.repo.findByPedidoId(dto);
    }
}
