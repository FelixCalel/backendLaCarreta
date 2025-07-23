import { ProdPedidoReceta } from '../../entities/produccion/prod-pedido-receta.entity';
import { UpdateProdPedidoRecetaDto } from '../../dtos/produccion/pedidoReceta/update-prod-pedido-receta.dto';
import { FindOneProdPedidoRecetaDto } from '../../dtos/produccion/pedidoReceta/find-one-prod-pedido-receta.dto';

export interface PedidoRecetaProduccionRepository {
    findByPedidoId(dto: FindOneProdPedidoRecetaDto): Promise<ProdPedidoReceta[]>;
    updateById(dto: UpdateProdPedidoRecetaDto): Promise<ProdPedidoReceta>;
}
