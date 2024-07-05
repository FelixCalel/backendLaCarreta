import { Router } from "express";
import { TipoSocioController } from "./controller";


export class TipoSocioRoutes{

    static get routes(): Router{
        
        const router = Router();
        // const datasourcePg = new EmpresaDataSourceImpl()
        // const empresaRepository = new EmpresaRepositoryImpl( datasourcePg )
        const tipoSocioController = new  TipoSocioController();

        // router.get('/',tipoSocioController.getAll)
        // router.get('/:empresaId',empresaController.getId)
        // router.post('/crearEmpresa',empresaController.crear)
        // router.put('/update',empresaController.actualizar)
        router.post('/sp_ins_tipo_socio',tipoSocioController.insertarTipoSocioSP)


        return router;
    }


}