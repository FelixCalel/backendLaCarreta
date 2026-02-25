import { PedidoRecetaProduccionRepository } from '../../../domain/repositories/produccion/pedido-produccion.repository';
import { PedidoRecetaProduccionDatasource } from '../../../domain/datasources/produccion/pedido-produccion.datasource';
import { FindOneProdPedidoRecetaDto } from '../../../domain/dtos/produccion/pedidoReceta/find-one-prod-pedido-receta.dto';
import { UpdateProdPedidoRecetaDto } from '../../../domain/dtos/produccion/pedidoReceta/update-prod-pedido-receta.dto';
import { ProdPedidoReceta } from '../../../domain/entities/produccion/prod-pedido-receta.entity';
import { CreateProdPedidoRecetaDto } from '../../../domain/dtos/produccion/pedidoReceta/create-prod-pedido-receta.dto';

export class PedidoRecetaRepositoryImpl implements PedidoRecetaProduccionRepository {
    constructor(private readonly datasource: PedidoRecetaProduccionDatasource) { }

    create(dto: CreateProdPedidoRecetaDto): Promise<ProdPedidoReceta> {
        return this.datasource.create(dto);
    }

    findByPedidoId(dto: FindOneProdPedidoRecetaDto): Promise<ProdPedidoReceta[]> {
        return this.datasource.findByPedidoId(dto);
    }

    updateById(dto: UpdateProdPedidoRecetaDto): Promise<ProdPedidoReceta> {
        return this.datasource.updateById(dto);
    }
}
