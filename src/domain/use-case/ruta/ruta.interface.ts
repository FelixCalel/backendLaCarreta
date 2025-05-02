
import { FindOneRutaDto } from "../../dtos/ruta/buscar-ruta.dto";
import { CreateRutaDto } from "../../dtos/ruta/crear-ruta.dto";
import { UpdateRutaDto } from "../../dtos/ruta/update-ruta.dto";
import { Ruta } from "../../entities/ruta.entity";

export interface CreateRutaUseCase {
    execute(dto: CreateRutaDto): Promise<Ruta>;
}

export interface GetAllRutaUseCase {
    execute(): Promise<Ruta[]>;
}

export interface GetRutaUseCase {
    execute(dto: FindOneRutaDto): Promise<Ruta | undefined>;
}

export interface UpdateRutaUseCase {
    execute(dto: UpdateRutaDto): Promise<Ruta>;
}

export interface DeleteRutaUseCase {
    execute(id: number): Promise<void>;
}
