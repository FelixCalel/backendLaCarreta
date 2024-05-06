import { spInsSocio } from "../services/sharpoint.service";
import { Request, Response } from 'express';

export class SPController {

    
    public insertarSocioSP = async (req: Request, res: Response)=> {
        const resultado = await spInsSocio();

        return res.status(200).json({"resultado:":resultado})
    }


}