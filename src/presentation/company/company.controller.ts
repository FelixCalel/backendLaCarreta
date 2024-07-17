import { Request, Response } from 'express';
import { CreateCompanyDto } from '../../domain/dtos/company/createCompany';
import { UpdateCompanyDto } from '../../domain/dtos/company/updateCompany';
import { GetAllCompanyCase, GetOneCompanyCase } from '../case-use/company/get-company';
import { CustomError } from '../../domain/errors';
import { CompanyRepository } from '../../domain/repositories/company.repository';
import { FindOneCompanyDto } from '../../domain/dtos/company/buscar-company';
import { CreateCompanyCase } from '../case-use/company/create-Company';
import { DeleteCompanyCase } from '../case-use/company/delete-company';
import { Company } from '../../domain/entities/company.entity';
import { UpdatedCompanyCase } from '../case-use/company/update-company';


export class CompanyController {

    constructor(
        private readonly companyRepository: CompanyRepository){}

    private handleError = (error: unknown, res: Response) => {
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message });
        }
        return res.status(500).json({ error: 'Internal Server Error' });
    }


    public getAll = async (req: Request, res: Response) => {
        new GetAllCompanyCase(this.companyRepository)
            .execute()
            .then(Company => res.json(Company))
            .catch(error => this.handleError(error, res));
    }


    
    public getById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const [error, findOneCompanyDto] = FindOneCompanyDto.findOne({ id: Number(id) }); // Asegúrate de convertir el id a número
        if (error) return res.status(400).json({ error });
    
        new GetOneCompanyCase(this.companyRepository)
            .execute(findOneCompanyDto!)
            .then(data => res.json(data))
            .catch(error => this.handleError(error, res));
    };
    
    public create = async (req: Request, res: Response) => {
        const [error, createCompanyDto] = CreateCompanyDto.create(req.body);
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }

        try {
            new CreateCompanyCase(this.companyRepository)
                .execute(createCompanyDto!)
                .then(() => res.status(201).json({ message: 'Company creado exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Unexpected Error:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };
    
    public updateCompanyById = async (req: Request, res: Response) => {
        const { id } = req.params;
        const [error, updateCompanyDto] = UpdateCompanyDto.create({ ...req.body, id: Number(id) });
        if (error) {
            console.log('Error:', error);
            return res.status(400).json({ message: error });
        }
    
        try {
            new UpdatedCompanyCase(this.companyRepository)
                .execute(updateCompanyDto!)
                .then(() => res.status(200).json({ message: 'Company actualizado exitosamente' }))
                .catch((error) => this.handleError(error, res));
        } catch (error) {
            console.error('Error inesperado:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };

    public deleteCompanyById = async (req: Request, res: Response) => {
        const { id } = req.params;
    
        try {
            new DeleteCompanyCase(this.companyRepository)
                .execute(Number(id))
                .then(() => res.status(200).json({ message: 'Company eliminado exitosamente' }))
                .catch((error) => {
                    if (error instanceof CustomError) {
                        return res.status(error.statusCode).json({ error: error.message });
                    }
                    this.handleError(error, res);
                });
        } catch (error) {
            console.error('Error inesperado:', error);
            res.status(500).json({ message: 'Error interno del servidor' });
        }
    };

}