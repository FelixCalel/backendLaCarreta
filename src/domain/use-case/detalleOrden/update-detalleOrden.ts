import { UpdateDetalleOrdenDto } from "../../dtos/DetalleOrden/actualizar-detalleOrden.dto";
import { DetalleOrden } from "../../entities/DetalleOrden.entity";
import { DetalleOrdenRepository } from "../../repositories/detalleOrden.repository";


export class UpdateDetalleOrdenCase {
  constructor(private readonly detalleOrdenRepository: DetalleOrdenRepository) {}

  async execute(updateDetalleOrdenDto: UpdateDetalleOrdenDto): Promise<DetalleOrden> {
    return this.detalleOrdenRepository.updateById(updateDetalleOrdenDto);
  }
}
