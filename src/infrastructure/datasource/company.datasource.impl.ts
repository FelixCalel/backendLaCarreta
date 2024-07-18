import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { prisma } from "../../data/postgres";
import { CreateCompanyDto } from "../../domain/dtos/company/createCompany";
import { Company } from "../../domain/entities/company.entity";
import { UpdateCompanyDto } from "../../domain/dtos/company/updateCompany";
import { CustomError } from "../../domain/errors/custom.error";
import { CompanyDatasource } from "../../domain/datasources/company.datasource";
import { FindOneCompanyDto } from "../../domain/dtos/company/buscar-company";


export class CompanyDataSourceImpl implements CompanyDatasource{

    async create(createCompanyDto: CreateCompanyDto): Promise<Company> {
        try {
            const { name } = createCompanyDto;
            const dataExist = await prisma.company.findFirst({ where: { name } });

            if (dataExist) {
                throw CustomError.badRequest("La Company ya existe");
            }

            const newDoc = await prisma.company.create({ data: createCompanyDto as any });
            console.log('Company creado exitosamente');
            return Company.fromObject(newDoc);
        } catch (error) {
            if (error instanceof CustomError) {
                console.error(error.message);
            } else {
                console.error('Error al crear el Company:', error);
            }
            throw error;
        }
    }
  
    async updatedById(updateCompanyDto: UpdateCompanyDto): Promise<Company> {
        const { id, name, alias, nit, db, ipdb } = updateCompanyDto;
    
        // Filtrar propiedades `undefined`
        const cleanUpdateData: any = {};
        Object.keys(updateCompanyDto).forEach(key => {
            const keyTyped = key as keyof typeof updateCompanyDto;
            if (updateCompanyDto[keyTyped] !== undefined) {
                cleanUpdateData[keyTyped] = updateCompanyDto[keyTyped];
            }
        });
    
        // Buscar registros duplicados, excluyendo el propio registro por ID
        const duplicate = await prisma.company.findFirst({
            where: {
                AND: [
                    { id: { not: id } }, // Excluir el registro actual
                    { name },
                    { alias },
                    { nit },
                    { db },
                    { ipdb },
                    { isActive: true } // Suponiendo que sólo consideras activos
                ]
            }
        });
    
        if (duplicate) {
            throw CustomError.badRequest('Ya existe un registro con los mismos datos activos');
        }
    
        const updatedDoc = await prisma.company.update({
            where: { id },
            data: cleanUpdateData,
        });
    
        return Company.fromObject(updatedDoc);
    }
    
  
  
      async getAll(): Promise<Company[]> {

        const companyDB = await prisma.company.findMany();
        return companyDB.map(data => Company.fromObject(data));
        
    }

    async getById(findOneCompanyDto: FindOneCompanyDto): Promise<Company> {
        const { id } = findOneCompanyDto;
        const getOneData = await prisma.company.findFirst({ where: { id, isActive: true } });

        if (getOneData?.isActive === false) throw CustomError.badRequest('Datos no disponibles revisar documentos en la DB');
        if (!getOneData) throw CustomError.badRequest('Datos no encontrados o no existen en la db :C');

        return Company.fromObject(getOneData);
    }

      async delete(id: number): Promise<void> {
        const existingDoc = await prisma.company.findFirst({ where: { id } });

        if (!existingDoc) {
            throw CustomError.badRequest('Datos no encontrados o no existen en la db');
        }

        if (existingDoc.isActive === false) {
            throw CustomError.badRequest('Esta Company ya está inactivo');
        }

        await prisma.company.update({
            where: { id },
            data: { isActive: false }
        });
    }
    }

    