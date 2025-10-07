import { CreateDetalleOrdenDto } from "../../dtos/DetalleOrden/create-detalleOrden.dto";
import { DetalleOrden } from "../../entities/DetalleOrden.entity";
import { DetalleOrdenRepository } from "../../repositories/detalleOrden.repository";
import { CreateDetalleOrdenUseCase } from "./detalleOrden.interface";

export class CreateDetalleOrdenCase implements CreateDetalleOrdenUseCase {
  constructor(private readonly repository: DetalleOrdenRepository) {}

  async execute(dto: CreateDetalleOrdenDto): Promise<DetalleOrden> {
    try {
      const result = await this.repository.create(dto);
      console.log("Detalle de Orden creado exitosamente:", result);
      return result;
    } catch (error) {
      console.error("Error al crear el Detalle de Orden:", error);
      if (error instanceof Error && "statusCode" in error) {
        // Si es un CustomError, propágalo tal cual
        throw error;
      }
      throw new Error("Error del servidor al crear el Detalle de Orden");
    }
  }
}
