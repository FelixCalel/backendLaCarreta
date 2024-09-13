import { FindOneDeuDto } from "../../dtos/deu/buscar-deu.dto";
import { CreateDeuDto } from "../../dtos/deu/crear-deu.dto";
import { UpdateDeuDto } from "../../dtos/deu/update-deu.dto";
import { Deudor } from "../../entities/deu.entity";

export interface CreateDeuUseCase {
    execute(dto: CreateDeuDto): Promise<Deudor>;
}

export interface GetAllDeuUseCase {
    execute(): Promise<Deudor[]>;
}

export interface GetDeuUseCase {
    execute(dto: FindOneDeuDto): Promise<Deudor | undefined>;
}

export interface UpdateDeuUseCase {
    execute(dto: UpdateDeuDto): Promise<Deudor>;
}

export interface DeleteDeuUseCase {
    execute(id: number): Promise<void>;
}

export interface GetAllInactivosDeuUseCase {
    execute(): Promise<Deudor[]>;
}
