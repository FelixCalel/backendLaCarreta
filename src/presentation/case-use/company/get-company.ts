import { FindOneCompanyDto } from "../../../domain/dtos/company/buscar-company";
import { Company } from "../../../domain/entities/company.entity";
import { CompanyRepository } from "../../../domain/repositories/company.repository";
import { GetAllCompanyUseCase, GetCompanyUseCase } from "../../../domain/use-case/company/company.case";


export class GetAllCompanyCase implements GetAllCompanyUseCase {

    constructor(
        private readonly repository: CompanyRepository
    ){}

    execute(): Promise<Company[]> {
        return this.repository.getAll()
    }
}

export class GetOneCompanyCase implements GetCompanyUseCase{

    constructor(
        private readonly repository: CompanyRepository
    ){}

    execute(id: FindOneCompanyDto): Promise<Company | undefined> {
        return this.repository.getById( id )
    }   
}

