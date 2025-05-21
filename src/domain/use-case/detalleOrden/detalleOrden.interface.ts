import { ConsolidadoPorProducto } from "../../datasources/detalleOrden.datasource";
import { UpdateDetalleOrdenDto } from "../../dtos/DetalleOrden/actualizar-detalleOrden.dto";
import { FindOneDetalleOrdenDto } from "../../dtos/DetalleOrden/buscar-detalleOrden.dto";
import { CreateDetalleOrdenDto } from "../../dtos/DetalleOrden/create-detalleOrden.dto";
import { DetalleOrden } from "../../entities/DetalleOrden.entity";
import { Pedido } from "../../entities/pedido.entity";


export interface CreateDetalleOrdenUseCase {
    execute(dto: CreateDetalleOrdenDto): Promise<DetalleOrden>;
}

export interface GetAllDetalleOrdenUseCase {
    execute(): Promise<DetalleOrden[]>;
}

export interface GetAllDetalleOrdenByRoleIdUseCase {
    execute(roleId: number): Promise<ConsolidadoPorProducto[]>;
}

export interface GetDetalleOrdenUseCase {
    execute(dto: FindOneDetalleOrdenDto): Promise<DetalleOrden | undefined>;
}

export interface UpdateDetalleOrdenUseCase {
    execute(dto: UpdateDetalleOrdenDto): Promise<DetalleOrden>;
}

export interface DeleteDetalleOrdenUseCase {
    execute(id: number, pedidoId: number): Promise<void>;
}


export interface CopyLastPedidoDetallesUseCase {
    execute(params: {
        ciudadId: number;
        deudorId: number;
        tiendaId: number;
        usuarioId: number;
    }): Promise<{
        pedido: Pedido;
        detalles: DetalleOrden[];
    }>;
}