import { DetalleOrdenRepository } from "../../../domain/repositories/detalleOrden.repository";
import { DeleteDetalleOrdenUseCase } from "../../../domain/use-case/detalleOrden/detalleOrden.case";

export class DeleteDetalleOrdenCase implements DeleteDetalleOrdenUseCase {
    constructor(
        private readonly repository: DetalleOrdenRepository
    ) {}

    execute(id: number, pedidoId: number): Promise<void> { 
        return this.repository.delete(id, pedidoId); 
    }
}
