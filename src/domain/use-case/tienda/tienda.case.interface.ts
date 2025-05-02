import { FindOneTiendaDto } from "../../dtos/tienda/buscar-tienda.dto";
import { CreateTiendaDto } from "../../dtos/tienda/crear-tienda.dto";
import { UpdateTiendaDto } from "../../dtos/tienda/update-tienda.dto";

import { Tienda } from "../../entities/tienda.entity";

export interface CreateTiendaUseCase {
    execute(dto: CreateTiendaDto): Promise<Tienda>;
}

export interface GetAllTiendaUseCase {
    execute(): Promise<Tienda[]>;
}

export interface GetTiendaUseCase {
    execute(dto: FindOneTiendaDto): Promise<Tienda | undefined>;
}

export interface UpdateTiendaUseCase {
    execute(dto: UpdateTiendaDto): Promise<Tienda>;
}

export interface DeleteTiendaUseCase {
    execute(id: number): Promise<void>;
}
