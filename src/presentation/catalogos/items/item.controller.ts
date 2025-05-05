import { Request, Response } from 'express';
import { CustomError } from '../../../domain/errors';
import { ItemRepository } from '../../../domain/repositories/item.repository';
import { GetAllItemCase } from '../../../domain/use-case/items/get-all-items';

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
        // Extrae filtros y parámetros de paginación desde req.query.
        const { nombre, codigo, page, pageSize } = req.query;
        const pageNum = parseInt(page as string) || 1;
        const pageSizeNum = parseInt(pageSize as string) || 10;

        // Se pasan los parámetros al caso de uso.
        new GetAllItemCase(this.itemRepository)
            .execute({ nombre: nombre as string, codigo: codigo as string, page: pageNum, pageSize: pageSizeNum })
            .then(items => {
                res.json(items);
            })
            .catch(error => this.handleError(error, res));
    };
}