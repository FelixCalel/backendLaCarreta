import { FindOneComprasDto } from "../../dtos/compras/buscar-compras";
import { CreateComprasDto } from "../../dtos/compras/create-compras";
import { UpdateComprasDto } from "../../dtos/compras/update.compras";
import { Compras } from "../../entities/compras.entity";


export interface CreateCompraUseCase {
    execute(dto: CreateComprasDto): Promise<Compras>;
}

export interface GetAllComprasUseCase {
    execute(roleId: number): Promise<Compras[]>;
}

export interface GetCompraUseCase {
    execute(dto: FindOneComprasDto): Promise<Compras | undefined>;
}

export interface UpdateComprasUseCase {
    execute(dto: UpdateComprasDto): Promise<Compras>;
}

export interface DeleteComprasUseCase {
    execute(id: number): Promise<void>;
}
