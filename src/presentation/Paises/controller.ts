import { Request, Response } from 'express';
import { spInsPais } from '../services/sharpoint.service';

export class PaisesController {

    public insertarPaisSP = async (req: Request, res: Response)=> {
        const resultado = await spInsPais();

        return res.status(200).json({"resultado:":resultado})
    }



}