import { ConsolidadoPorProducto } from "../../datasources/detalleOrden.datasource";
//import { DetalleOrden } from "../../entities/DetalleOrden.entity";
import { DetalleOrdenRepository } from "../../repositories/detalleOrden.repository";
import { GetAllDetalleOrdenByRoleIdUseCase } from "./detalleOrden.interface";



export class GetAllDetalleOrdenByRoleIdCase implements GetAllDetalleOrdenByRoleIdUseCase {
    constructor(private repo: DetalleOrdenRepository) { }
    execute(roleId: number): Promise<ConsolidadoPorProducto[]> {
        return this.repo.getAllByRoleId(roleId);
    }
}