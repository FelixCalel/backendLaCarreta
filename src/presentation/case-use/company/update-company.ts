import { UpdateCompanyDto } from "../../../domain/dtos/company/updateCompany";
import { Company } from "../../../domain/entities/company.entity";
import { CompanyRepository } from "../../../domain/repositories/company.repository";
import { UpdateCompanyUseCase } from "../../../domain/use-case/company/company.case";



export class UpdatedCompanyCase implements UpdateCompanyUseCase {
    constructor(
        private readonly repository: CompanyRepository
    ){}

    execute(dto: UpdateCompanyDto): Promise<Company> {
        return this.repository.updatedById(dto);
    }
}