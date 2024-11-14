import { CreateCompanyDto } from "../../dtos/company/createCompany";
import { Company } from "../../entities/company.entity";
import { companyRepository } from "../../repositories/company.repository";



export interface CreateCompanyUseCase {


    execute( dto: CreateCompanyDto): Promise<Company>
}

export class CreateCompany implements CreateCompanyUseCase {

    constructor(
        private readonly repository: companyRepository
    ){}
    execute(dto: CreateCompanyDto): Promise<Company> {
  
        const result = this.repository.crear(dto);
        try {
            console.log(result);
            return result 
        } catch (error) {

            console.log(error);

            return result;
        }

        
    }


}