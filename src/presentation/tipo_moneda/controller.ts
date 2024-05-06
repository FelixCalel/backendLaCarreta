import { Request, Response } from 'express';
import { spInsTipoMoneda } from '../services/sharpoint.service';


export class TipoMonedaController {

    public insertarTipoMonedaSP = async (req: Request, res: Response)=> {
        const resultado = await spInsTipoMoneda();

        return res.status(200).json({"resultado:":resultado})
    }



}