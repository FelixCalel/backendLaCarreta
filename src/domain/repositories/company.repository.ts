import { FindOneCompanyDto } from "../dtos/company/buscar-company";
import { CreateCompanyDto } from "../dtos/company/createCompany";
import { UpdateCompanyDto } from "../dtos/company/updateCompany";
import { Company } from "../entities/company.entity";


export abstract class CompanyRepository {

    abstract getAll(): Promise<Company[]>;

    abstract getById(findOneCompanyDto: FindOneCompanyDto): Promise<Company>;

    abstract create(crearCompanyDto: CreateCompanyDto ): Promise<Company>;

    abstract updatedById( updateCompanyDto: UpdateCompanyDto ) : Promise<Company>;

    abstract deleteById( deleteCompanyDto: UpdateCompanyDto ) : Promise<Company>;

    delete(id: number): Promise<void> {
        throw new Error('Method not implemented.');
    }

}