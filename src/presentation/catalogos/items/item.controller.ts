import { Request, Response } from 'express';
import { CustomError } from '../../../domain/errors';
import { ItemRepository } from '../../../domain/repositories/item.repository';
import { GetAllItemCase } from '../../../domain/use-case/items/get-all-items';
import { GetItemsMetadataUseCase } from '../../../domain/use-case/items/get-metadata-item';
import { UpdateItemStatusUseCase } from '../../../domain/use-case/items/UpdateItemStatusUseCase';
import { UpdateDeudorUseCase } from '../../../domain/use-case/items/UpdateDeudorUseCase';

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

        try {
            const items = await new GetAllItemCase(this.itemRepository)
                .execute({ nombre: nombre as string, codigo: codigo as string, page: pageNum, pageSize: pageSizeNum });
            res.json(items);
        } catch (error) {
            this.handleError(error, res);
        }
    };

    public getItemsMetadata = async (_req: Request, res: Response) => {
        try {
            const useCase = new GetItemsMetadataUseCase();
            const metadata = await useCase.execute("Producto");
            return res.status(200).json(metadata);
        } catch (error: any) {
            this.handleError(error, res);
        }
    };

    public updateStatus = async (req: Request, res: Response) => {
        const { id } = req.params;
        const { estaActivo } = req.body; // este valor debe ser un booleano

        if (!id || isNaN(Number(id))) {
            return res.status(400).json({ error: 'El ID del producto no es válido.' });
        }

        const isActiveBoolean = estaActivo === true;  // ya es un booleano, no es necesario convertirlo

        try {
            const updatedProduct = await new UpdateItemStatusUseCase(this.itemRepository)
                .execute({ id: parseInt(id), estaActivo: isActiveBoolean });

            res.json(updatedProduct);
        } catch (error) {
            this.handleError(error, res);
        }
    };


    public updateDeudor = async (req: Request, res: Response) => {
        const { id, deuId } = req.body;
        try {
            const updatedProduct = await new UpdateDeudorUseCase(this.itemRepository)
                .execute({ id, deuId });
            res.json(updatedProduct);
        } catch (error) {
            this.handleError(error, res);
        }
    };
}
