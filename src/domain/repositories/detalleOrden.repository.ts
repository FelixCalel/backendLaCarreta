import { UpdateDetalleOrdenDto } from "../dtos/DetalleOrden/actualizar-detalleOrden.dto";
import { CreateDetalleOrdenDto } from "../dtos/DetalleOrden/create-detalleOrden.dto";
import { DetalleOrden } from "../entities/DetalleOrden.entity";

export abstract class DetalleOrdenRepository {
  
  abstract getAll(): Promise<DetalleOrden[]>;
  abstract create(createDetalleOrdenDto: CreateDetalleOrdenDto): Promise<DetalleOrden>;
  abstract delete(id: number): Promise<void>;

}
