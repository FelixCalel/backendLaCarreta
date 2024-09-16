import { DetalleOrden } from "../../../domain/entities/DetalleOrden.entity";
import { DetalleOrdenRepository } from "../../../domain/repositories/detalleOrden.repository";
import { GetAllDetalleOrdenUseCase } from "../../../domain/use-case/detalleOrden/detalleOrden.case";


export class GetAllDetalleOrdenCase implements GetAllDetalleOrdenUseCase {

    constructor(
        private readonly repository: DetalleOrdenRepository
    ){}

    execute(): Promise<DetalleOrden[]> {
        return this.repository.getAll();
    }
}
