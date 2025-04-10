import { Request, Response } from 'express';
import { CustomError } from '../../domain/errors';
import { ItemRepository } from '../../domain/repositories/item.repository';
import { GetAllItemCase } from '../case-use/item/get-all-items';

export class ItemController {
    constructor(private readonly itemRepository: ItemRepository) { }

    private handleError = (error: unknown, res: Response) => {
        console.error("Error en ItemController:", error);
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message });
        }
        return res.status(500).json({ error: 'Internal Server Error' });
    };

    public getAll = async (req: Request, res: Response) => {
        //console.log("ItemController: getAll llamado");
        new GetAllItemCase(this.itemRepository)
            .execute()
            .then(items => {
                //console.log("GetAllItemCase retornó:", items);
                res.json(items);
            })
            .catch(error => this.handleError(error, res));
    };
}
