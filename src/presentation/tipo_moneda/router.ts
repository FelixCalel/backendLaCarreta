import { Router } from "express";
import { TipoMonedaController } from "./controller";

export class TipoMonedaRoutes{

    static get routes(): Router{

        const router = Router();
        // const datasourcePg = new EmpresaDataSourceImpl()
        // const empresaRepository = new EmpresaRepositoryImpl( datasourcePg )
        const tipoMonedaController = new  TipoMonedaController();

        // router.get('/',tipoSocioController.getAll)
        // router.get('/:empresaId',empresaController.getId)
        // router.post('/crearEmpresa',empresaController.crear)
        // router.put('/update',empresaController.actualizar)
        router.post('/sp_ins_tipo_moneda',tipoMonedaController.insertarTipoMonedaSP)


        return router;
    }


}