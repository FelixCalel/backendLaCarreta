import { ProdPedidoReceta } from '../../entities/produccion/prod-pedido-receta.entity';
import { FindOneProdPedidoRecetaDto } from '../../dtos/produccion/pedidoReceta/find-one-prod-pedido-receta.dto';
import { UpdateProdPedidoRecetaDto } from '../../dtos/produccion/pedidoReceta/update-prod-pedido-receta.dto';

import { CreateProdPedidoRecetaDto } from '../../dtos/produccion/pedidoReceta/create-prod-pedido-receta.dto';

export abstract class PedidoRecetaProduccionDatasource {
    abstract create(dto: CreateProdPedidoRecetaDto): Promise<ProdPedidoReceta>;
    abstract findByPedidoId(dto: FindOneProdPedidoRecetaDto): Promise<ProdPedidoReceta[]>;
    abstract updateById(dto: UpdateProdPedidoRecetaDto): Promise<ProdPedidoReceta>;
}
