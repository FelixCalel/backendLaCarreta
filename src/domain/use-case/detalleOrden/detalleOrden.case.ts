import { UpdateDetalleOrdenDto } from "../../dtos/DetalleOrden/actualizar-detalleOrden.dto";
import { FindOneDetalleOrdenDto } from "../../dtos/DetalleOrden/buscar-detalleOrden.dto";
import { CreateDetalleOrdenDto } from "../../dtos/DetalleOrden/create-detalleOrden.dto";
import { DetalleOrden } from "../../entities/DetalleOrden.entity";


export interface CreateDetalleOrdenUseCase {
    execute(dto: CreateDetalleOrdenDto): Promise<DetalleOrden>;
}

export interface GetAllDetalleOrdenUseCase {
    execute(): Promise<DetalleOrden[]>;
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
        pedidoId: number;
        deudorId: number;
        tiendaId: number;
    }): Promise<DetalleOrden[]>;
}