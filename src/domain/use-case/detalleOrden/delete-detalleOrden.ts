import { DetalleOrdenRepository } from "../../repositories/detalleOrden.repository";
import { DeleteDetalleOrdenUseCase } from "./idetalleOrden.case.interface";

export class DeleteDetalleOrdenCase implements DeleteDetalleOrdenUseCase {
    constructor(
        private readonly repository: DetalleOrdenRepository
    ) {}

    // Solo se necesita el ID para eliminar
    execute(id: number): Promise<void> { 
        return this.repository.delete(id); 
    }
}
