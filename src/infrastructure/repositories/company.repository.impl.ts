import { CompanyDatasource } from "../../domain/datasources/company.datasource";
import { FindOneCompanyDto } from "../../domain/dtos/company/buscar-company";
import { CreateCompanyDto } from "../../domain/dtos/company/createCompany";
import { UpdateCompanyDto } from "../../domain/dtos/company/updateCompany";
import { Company } from "../../domain/entities/company.entity";
import { CompanyRepository } from "../../domain/repositories/company.repository";

export class CompanyRepositoryImpl implements CompanyRepository {
    constructor(private readonly datasource: CompanyDatasource){}
    deleteById(deleteCompanyDto: UpdateCompanyDto): Promise<Company> {
        throw new Error("Method not implemented.");
    }

    getById(findDeuDto: FindOneCompanyDto): Promise<Company> {
        return this.datasource.getById(findDeuDto);
    }
    
    delete(id: number): Promise<void> {  // Añadir método delete
        return this.datasource.delete(id);
    }
    
    getAll(): Promise<Company[]> {
        return  this.datasource.getAll();
    }

    async create(createCompanyDto: CreateCompanyDto): Promise<Company>{
        return await this.datasource.create(createCompanyDto);
    }

    updatedById(updateCompanyDto: UpdateCompanyDto): Promise<Company> {
        return this.datasource.updatedById(updateCompanyDto);
    }
}