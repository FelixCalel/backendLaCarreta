import { FindOneCiudadDto } from "../../dtos/ciudad/buscar-ciudad";
import { CreateCiudadDto } from "../../dtos/ciudad/create-ciudad";
import { UpdateCiudadDto } from "../../dtos/ciudad/update.ciudad";
import { Ciudad } from "../../entities/ciudad.entity";


export interface CreateCiudadUseCase {
    execute(dto: CreateCiudadDto): Promise<Ciudad>;
}

export interface GetAllCiudadUseCase {
    execute(): Promise<Ciudad[]>;
}

export interface GetCiudadUseCase {
    execute(dto: FindOneCiudadDto): Promise<Ciudad | undefined>;
}

export interface UpdateCiudadUseCase {
    execute(dto: UpdateCiudadDto): Promise<Ciudad>;
}

export interface DeleteCiudadUseCase {
    execute(id: number): Promise<void>;
}
