import { Request, Response } from 'express';
import { spInsTipoSocio } from "../services/sharpoint.service";



export class TipoSocioController {

    public insertarTipoSocioSP = async (req: Request, res: Response)=> {
        const resultado = await spInsTipoSocio();
        
        return res.status(200).json({"resultado:":resultado})
    }



}