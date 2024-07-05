import { FindOneDeuDto } from "../../dtos/deu/buscar-deu.dto";
import { CreateDeuDto } from "../../dtos/deu/crear-deu.dto";
import { UpdateDeuDto } from "../../dtos/deu/update-deu.dto";
import { DeuEntity } from "../../entities/deu.entity";

export interface CreateDeuUseCase {
    execute(dto: CreateDeuDto): Promise<DeuEntity>;
}

export interface GetAllDeuUseCase {
    execute(): Promise<DeuEntity[]>;
}

export interface GetDeuUseCase {
    execute(dto: FindOneDeuDto): Promise<DeuEntity | undefined>;
}

export interface UpdateDeuUseCase {
    execute(dto: UpdateDeuDto): Promise<DeuEntity>;
}

export interface DeleteDeuUseCase {
    execute(id: number): Promise<void>;
}

export interface GetAllInactivosDeuUseCase {
    execute(): Promise<DeuEntity[]>;
}
