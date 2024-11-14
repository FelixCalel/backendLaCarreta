import { UpdateEstadoDto } from "../../dtos/estado/actualizar.estado.dto";
import { FindOneEstadoDto } from "../../dtos/estado/buscar.estado.dto";
import { CreateEstadoDto } from "../../dtos/estado/crear.estado.dto";
import { Estado } from "../../entities/estado.entity";



export interface CreateEstadoUseCase {
    execute(dto: CreateEstadoDto): Promise<Estado>;
}

export interface GetAllEstadoUseCase {
    execute(): Promise<Estado[]>;
}

export interface GetEstadoUseCase {
    execute(dto: FindOneEstadoDto): Promise<Estado | undefined>;
}

export interface UpdateEstadoUseCase {
    execute(dto: UpdateEstadoDto): Promise<Estado>;
}

export interface DeleteEstadoUseCase {
    execute(id: number): Promise<void>;
}
