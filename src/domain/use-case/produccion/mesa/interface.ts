import { Mesa } from "../../../entities/produccion/mesa.entities";

export interface GetAllMesaUseCase {
    execute(): Promise<Mesa[]>;
}

export interface GetAllMesaWithoutAreaUseCase {
    execute(): Promise<Mesa[]>;
}