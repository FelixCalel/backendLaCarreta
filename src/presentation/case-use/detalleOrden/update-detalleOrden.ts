import { UpdateDetalleOrdenDto } from "../../../domain/dtos/DetalleOrden/actualizar-detalleOrden.dto";
import { DetalleOrden } from "../../../domain/entities/DetalleOrden.entity";
import { DetalleOrdenRepository } from "../../../domain/repositories/detalleOrden.repository";


export class UpdateDetalleOrdenCase {
  constructor(private readonly detalleOrdenRepository: DetalleOrdenRepository) {}

  async execute(updateDetalleOrdenDto: UpdateDetalleOrdenDto): Promise<DetalleOrden> {
    return this.detalleOrdenRepository.updateById(updateDetalleOrdenDto);
  }
}
