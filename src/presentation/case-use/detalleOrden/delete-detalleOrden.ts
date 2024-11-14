import { DetalleOrdenRepository } from "../../../domain/repositories/detalleOrden.repository";
import { DeleteDetalleOrdenUseCase } from "../../../domain/use-case/detalleOrden/detalleOrden.case";

export class DeleteDetalleOrdenCase implements DeleteDetalleOrdenUseCase {
    constructor(
        private readonly repository: DetalleOrdenRepository
    ) {}

    // Solo se necesita el ID para eliminar
    execute(id: number): Promise<void> { 
        return this.repository.delete(id); 
    }
}
