import { ProdMPSolicitada } from "../../../entities/produccion/mpSolicitada.entities";

// Definir las interfaces de los casos de uso

export interface GetAllMPSolicitada {
    execute(): Promise<ProdMPSolicitada[]>;
}

export interface GetMPSolicitadaById {
    execute(id: number): Promise<ProdMPSolicitada | null>;
}

export interface CreateMPSolicitada {
    execute(data: any): Promise<ProdMPSolicitada>; // Puede ser un DTO
}

export interface UpdateMPSolicitada {
    execute(id: number, data: any): Promise<ProdMPSolicitada>; // Puede ser un DTO
}
