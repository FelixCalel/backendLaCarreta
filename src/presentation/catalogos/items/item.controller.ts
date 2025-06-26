import { Request, Response } from 'express';
import { CustomError } from '../../../domain/errors';
import { ItemRepository } from '../../../domain/repositories/item.repository';
import { GetAllItemCase } from '../../../domain/use-case/items/get-all-items';
import { GetItemsMetadataUseCase } from '../../../domain/use-case/items/get-metadata-item';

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
        const { nombre, codigo, page, pageSize } = req.query;
        const pageNum = parseInt(page as string) || 1;
        const pageSizeNum = parseInt(pageSize as string) || 10;

        new GetAllItemCase(this.itemRepository)
            .execute({ nombre: nombre as string, codigo: codigo as string, page: pageNum, pageSize: pageSizeNum })
            .then(items => {
                res.json(items);
            })
            .catch(error => this.handleError(error, res));
    };

    public getItemsMetadata = async (_req: Request, res: Response) => {
        try {
            const useCase = new GetItemsMetadataUseCase();
            const metadata = await useCase.execute("Producto");
            return res.status(200).json(metadata);
        } catch (error: any) {
            return this.handleError(error, res);
        }
    };
}