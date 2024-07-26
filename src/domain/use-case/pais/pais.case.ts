import { FindOnePaisDto } from "../../dtos/pais/buscar-pais";
import { CreatePaisDto } from "../../dtos/pais/create-pais";
import { UpdatePaisDto } from "../../dtos/pais/update.pais";
import { Pais } from "../../entities/pais.entity";



export interface CreatePaisUseCase {
    execute(dto: CreatePaisDto): Promise<Pais>;
}

export interface GetAllPaisUseCase {
    execute(): Promise<Pais[]>;
}

export interface GetPaisUseCase {
    execute(dto: FindOnePaisDto): Promise<Pais | undefined>;
}

export interface UpdatePaisUseCase {
    execute(dto: UpdatePaisDto): Promise<Pais>;
}

export interface DeletePaisUseCase {
    execute(id: number): Promise<void>;
}
