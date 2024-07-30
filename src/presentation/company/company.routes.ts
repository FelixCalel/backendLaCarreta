import { Router } from "express";
import { CompanyController } from "./company.controller";
import { CompanyRepositoryImpl } from "../../infrastructure/repositories/company.repository.impl";
import { CompanyDataSourceImpl } from "../../infrastructure/datasource/company.datasource.impl";

export class companyRoutes{

    static get routes(): Router{

        const router = Router();
        const datasource = new CompanyDataSourceImpl ()
        const permissionRepository= new CompanyRepositoryImpl (datasource)
        const companyController = new CompanyController(permissionRepository);

        // Para obtener todos las Companies 
        router.get('/todos',companyController.getAll)
        // Para obtener todas las companies por ID
        router.get('/id/:id',companyController.getById)
        // Para Crear una Company nueva
        router.post('/create',companyController.create)
        // Para actualizar una company
        router.put('/update/:id',companyController.updateCompanyById)

        // Para borrar una Company   
        router.delete('/delete/:id',companyController.deleteCompanyById)
        
        return router;
    
    }

}