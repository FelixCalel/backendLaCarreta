import { Router } from "express";
import { EmpresaController } from "./controller";
import { EmpresaRepositoryImpl } from "../../infrastructure/repositories/empresa.repository.impl";
import { EmpresaDataSourceImpl } from "../../infrastructure/datasource/empresa.datasource.impl";


export class EmpresaRoutes{

    static get routes(): Router{

        const router = Router();
        const datasourcePg = new EmpresaDataSourceImpl()
        const empresaRepository = new EmpresaRepositoryImpl( datasourcePg )
        const empresaController = new EmpresaController(empresaRepository);

        router.get('/',empresaController.getAll)
        router.get('/:empresaId',empresaController.getId)
        router.post('/crearEmpresa',empresaController.crear)
        router.put('/update',empresaController.actualizar)
        router.post('/sp_ins_empresa',empresaController.insertarEmpresaSP)
        
        return router;
    }

}