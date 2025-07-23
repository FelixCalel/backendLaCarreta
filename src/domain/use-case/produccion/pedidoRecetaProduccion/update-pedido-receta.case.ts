import { UpdateProdPedidoRecetaDto } from '../../../dtos/produccion/pedidoReceta/update-prod-pedido-receta.dto';
import { ProdPedidoReceta } from '../../../entities/produccion/prod-pedido-receta.entity';
import { PedidoRecetaProduccionRepository } from '../../../repositories/produccion/pedido-produccion.repository';

export class UpdatePedidoRecetaCase {
    constructor(private readonly repo: PedidoRecetaProduccionRepository) { }

    execute(dto: UpdateProdPedidoRecetaDto): Promise<ProdPedidoReceta> {
        return this.repo.updateById(dto);
    }
}
