import { ProdMPSolicitada } from "../../entities/produccion/mpSolicitada.entities";

export abstract class ProdMPSolicitadaDataSource {
    abstract getAll(): Promise<ProdMPSolicitada[]>; 
    abstract getById(id: number): Promise<ProdMPSolicitada | null>; 
    abstract create(data: Partial<ProdMPSolicitada>): Promise<ProdMPSolicitada>; 
    abstract update(id: number, data: Partial<ProdMPSolicitada>): Promise<ProdMPSolicitada>;
}
