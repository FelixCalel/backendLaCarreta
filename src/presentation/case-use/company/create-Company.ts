import { CreateCompanyDto } from "../../../domain/dtos/company/createCompany";
import { Company } from "../../../domain/entities/company.entity";
import { CompanyRepository } from "../../../domain/repositories/company.repository";
import { CreateCompanyUseCase } from "../../../domain/use-case/company/company.case";



export class CreateCompanyCase implements CreateCompanyUseCase {
    constructor(
        private readonly repository: CompanyRepository
    ){}

    execute(dto: CreateCompanyDto): Promise<Company>{
        // console.log(dto);
        const result = this.repository.create(dto);
        try{
            console.log(result);
            return result
        }catch(error){
            console.log("Error del servidor",error);
            return result;
        }
    }

}