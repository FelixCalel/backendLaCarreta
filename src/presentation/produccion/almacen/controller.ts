import { Request, Response } from 'express';
import { CustomError } from '../../../domain/errors/custom.error';
import { AlmacenRepository } from '../../../domain/repositories/produccion/almacen.repository';
import { GetAllAlmacenesCase } from '../../../domain/use-case/produccion/almacen/get-all-almacenes.case';

export class AlmacenController {
    constructor(private readonly repository: AlmacenRepository) { }

    private handleError = (error: unknown, res: Response) => {
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message });
        }
        console.error(error);
        return res.status(500).json({ error: 'Internal Server Error' });
    };

    public getAll = async (req: Request, res: Response) => {
        new GetAllAlmacenesCase(this.repository)
            .execute()
            .then(list => res.json(list))
            .catch(e => this.handleError(e, res));
    };
}
