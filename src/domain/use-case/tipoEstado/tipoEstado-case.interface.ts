import { FindOneTipoEstadoDto } from "../../dtos/tipoEstado/buscar-tipoEstado.dto";
import { CreateTipoEstadoDto } from "../../dtos/tipoEstado/crear-tipoEstado.dto";
import { UpdateTipoEstadoDto } from "../../dtos/tipoEstado/update-tipoEstado.dto";
import { TipoEstado } from "../../entities/TipoEstado.entity";


export interface CreateTipoEstadoUseCase {
    execute(dto: CreateTipoEstadoDto): Promise<TipoEstado>;
}

export interface GetAllTipoEstadoUseCase {
    execute(): Promise<TipoEstado[]>;
}

export interface GetTipoEstadoUseCase {
    execute(dto: FindOneTipoEstadoDto): Promise<TipoEstado | undefined>;
}

export interface UpdateTipoEstadoUseCase {
    execute(dto: UpdateTipoEstadoDto): Promise<TipoEstado>;
}

export interface DeleteTipoEstadoUseCase {
    execute(id: number): Promise<void>;
}
