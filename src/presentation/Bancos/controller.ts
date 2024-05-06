import { Request, Response } from 'express';
import { spInsBancos } from '../services/sharpoint.service';


export class BancoController {

    public insertarBancoSP = async (req: Request, res: Response)=> {
        const resultado = await spInsBancos();

        return res.status(200).json({"resultado:":resultado})
    }



}