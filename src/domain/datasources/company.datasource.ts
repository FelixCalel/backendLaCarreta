import { FindOneCompanyDto } from "../dtos/company/buscar-company";
import { CreateCompanyDto } from "../dtos/company/createCompany";
import { UpdateCompanyDto } from "../dtos/company/updateCompany";
import { Company } from "../entities/company.entity";

export abstract class  CompanyDatasource {

    abstract getAll() : Promise<Company[]>;

    abstract getById(findOneCompanyDto: FindOneCompanyDto): Promise<Company>;

    abstract create(createDeuDto: CreateCompanyDto): Promise<Company>;

    abstract updatedById(updateDeuDto: UpdateCompanyDto): Promise<Company>;  // Añade este método

    abstract delete(id: number): Promise<void>;

}