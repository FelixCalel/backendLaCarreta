import { DetalleOrden } from "../../entities/DetalleOrden.entity";
import { DetalleOrdenRepository } from "../../repositories/detalleOrden.repository";
import { GetAllDetalleOrdenUseCase } from "./detalleOrden.interface";


export class GetAllDetalleOrdenCase implements GetAllDetalleOrdenUseCase {

    constructor(
        private readonly repository: DetalleOrdenRepository
    ) { }

    execute(): Promise<DetalleOrden[]> {
        return this.repository.getAll();
    }
}


