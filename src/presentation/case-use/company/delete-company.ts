import { CompanyRepository } from "../../../domain/repositories/company.repository";
import { DeleteCompanyUseCase } from "../../../domain/use-case/company/company.case";


export class DeleteCompanyCase implements DeleteCompanyUseCase {
    constructor(
        private readonly repository: CompanyRepository
    ){}

    execute(id: number): Promise<void> {
        return this.repository.delete(id);
    }
}
