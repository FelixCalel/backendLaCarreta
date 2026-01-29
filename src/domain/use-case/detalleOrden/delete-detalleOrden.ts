import { DetalleOrdenRepository } from "../../repositories/detalleOrden.repository";
import { DeleteDetalleOrdenUseCase } from "./detalleOrden.interface";

export class DeleteDetalleOrdenCase implements DeleteDetalleOrdenUseCase {
    constructor(
        private readonly repository: DetalleOrdenRepository
    ) { }

    execute(id: number, userId?: number): Promise<void> {
        return this.repository.delete(id, userId);
    }
}
