import { FindOneEmpresaDto } from "../../dtos/empresas/buscar-empresa.dto";
import { CreateEmpresaDto } from "../../dtos/empresas/crear-empresa.dto";
import { UpdateEmpresaDto } from "../../dtos/empresas/update-empresa.dto";
import { Empresa } from "../../entities/empresa.entity";


export interface CreateEmpresaUseCase {
    execute(dto: CreateEmpresaDto): Promise<Empresa>;
}

export interface GetAllEmpresaUseCase {
    execute(): Promise<Empresa[]>;
}

export interface GetEmpresaUseCase {
    execute(dto: FindOneEmpresaDto): Promise<Empresa | undefined>;
}

export interface UpdateEmpresaUseCase {
    execute(dto: UpdateEmpresaDto): Promise<Empresa>;
}

export interface DeleteEmpresaUseCase {
    execute(id: number): Promise<void>;
}
