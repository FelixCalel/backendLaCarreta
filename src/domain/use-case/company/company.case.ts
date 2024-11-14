import { FindOneCompanyDto } from "../../dtos/company/buscar-company";
import { CreateCompanyDto } from "../../dtos/company/createCompany";
import { UpdateCompanyDto } from "../../dtos/company/updateCompany";
import { Company } from "../../entities/company.entity";


export interface CreateCompanyUseCase {
    execute(dto: CreateCompanyDto): Promise<Company>;
}

export interface GetAllCompanyUseCase {
    execute(): Promise<Company[]>;
}

export interface GetCompanyUseCase {
    execute(dto: FindOneCompanyDto): Promise<Company | undefined>;
}

export interface UpdateCompanyUseCase {
    execute(dto: UpdateCompanyDto): Promise<Company>;
}

export interface DeleteCompanyUseCase {
    execute(id: number): Promise<void>;
}