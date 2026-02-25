import { ProdPedidoReceta } from '../../entities/produccion/prod-pedido-receta.entity';
import { UpdateProdPedidoRecetaDto } from '../../dtos/produccion/pedidoReceta/update-prod-pedido-receta.dto';
import { FindOneProdPedidoRecetaDto } from '../../dtos/produccion/pedidoReceta/find-one-prod-pedido-receta.dto';

import { CreateProdPedidoRecetaDto } from '../../dtos/produccion/pedidoReceta/create-prod-pedido-receta.dto';

export interface PedidoRecetaProduccionRepository {
    create(dto: CreateProdPedidoRecetaDto): Promise<ProdPedidoReceta>;
    findByPedidoId(dto: FindOneProdPedidoRecetaDto): Promise<ProdPedidoReceta[]>;
    updateById(dto: UpdateProdPedidoRecetaDto): Promise<ProdPedidoReceta>;
}
