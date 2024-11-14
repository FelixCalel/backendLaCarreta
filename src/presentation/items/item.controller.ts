import { Request, Response } from 'express';
import { CustomError } from '../../domain/errors';
import { ItemRepository } from '../../domain/repositories/item.repository';
import { GetAllItemCase } from '../case-use/item/get-all-items';

export class ItemController {
    constructor(private readonly itemRepository: ItemRepository) {}

    // Manejo de errores centralizado
    private handleError = (error: unknown, res: Response) => {
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message });
        }
        return res.status(500).json({ error: 'Internal Server Error' });
    };

    // Obtener todos los items (con filtros opcionales si los hubiera)
    public getAll = async (req: Request, res: Response) => {
        new GetAllItemCase(this.itemRepository)
            .execute()
            .then(items => res.json(items))
            .catch(error => this.handleError(error, res));
    };
}
