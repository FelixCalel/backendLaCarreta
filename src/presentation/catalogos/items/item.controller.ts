import { Request, Response } from 'express';
import { CustomError } from '../../../domain/errors';
import { ItemRepository } from '../../../domain/repositories/item.repository';
import { GetAllItemCase } from '../../../domain/use-case/items/get-all-items';
import { GetItemsMetadataUseCase } from '../../../domain/use-case/items/get-metadata-item';
import { UpdateItemStatusUseCase } from '../../../domain/use-case/items/UpdateItemStatusUseCase';
//import { UpdateDeudorUseCase } from '../../../domain/use-case/items/UpdateDeudorUseCase';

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

    public getActivosByDeudor = async (req: Request, res: Response) => {
        const { deudorId } = req.params;
        const { search, page, pageSize } = req.query;

        const deudorIdNum = parseInt(deudorId, 10);
        if (isNaN(deudorIdNum) || deudorIdNum <= 0) {
            return res.status(400).json({ error: "deudorId inválido" });
        }

        const pageNum = parseInt(page as string, 10) || 1;
        const pageSizeNum = parseInt(pageSize as string, 10) || 100;

        try {
            const result = await this.itemRepository.getActivosByDeudor(deudorIdNum, {
                search: (search as string) || "",
                page: pageNum,
                pageSize: pageSizeNum,
            });
            return res.json(result);
        } catch (error) {
            this.handleError(error, res);
        }
    };

    public updateStatus = async (req: Request, res: Response) => {
        const { id } = req.params;
        const { estaActivo } = req.body;

        if (!id || isNaN(Number(id))) {
            return res.status(400).json({ error: 'El ID del producto no es válido.' });
        }

        const isActiveBoolean = estaActivo === true;

        try {
            const updatedProduct = await new UpdateItemStatusUseCase(this.itemRepository)
                .execute({ id: parseInt(id), estaActivo: isActiveBoolean });

            res.json(updatedProduct);
        } catch (error) {
            this.handleError(error, res);
        }
    };

    public setDeudores = async (req: Request, res: Response) => {
        const { id } = req.params;
        const { deudorIds } = req.body as { deudorIds: number[] };
        if (!Array.isArray(deudorIds) || deudorIds.length === 0) {
            return res.status(400).json({ error: 'deudorIds debe ser un arreglo no vacío' });
        }
        try {
            const item = await this.itemRepository.setDeudores(+id, deudorIds);
            res.json(item);
        } catch (error) {
            this.handleError(error, res);
        }
    };

    public addDeudores = async (req: Request, res: Response) => {
        const { id } = req.params;
        const { deudorIds } = req.body as { deudorIds: number[] };
        if (!Array.isArray(deudorIds) || deudorIds.length === 0) {
            return res.status(400).json({ error: 'deudorIds debe ser un arreglo no vacío' });
        }
        try {
            const item = await this.itemRepository.addDeudores(+id, deudorIds);
            res.json(item);
        } catch (error) {
            this.handleError(error, res);
        }
    };

    public removeDeudores = async (req: Request, res: Response) => {
        const { id } = req.params;
        const { deudorIds } = req.body as { deudorIds: number[] };
        if (!Array.isArray(deudorIds) || deudorIds.length === 0) {
            return res.status(400).json({ error: 'deudorIds debe ser un arreglo no vacío' });
        }
        try {
            const item = await this.itemRepository.removeDeudores(+id, deudorIds);
            res.json(item);
        } catch (error) {
            this.handleError(error, res);
        }
    };

    public getClassificaciones = async (_req: Request, res: Response) => {
        try {
            const clasificaciones = await this.itemRepository.getClassificaciones();
            res.json(clasificaciones);
        } catch (error) {
            this.handleError(error, res);
        }
    };

}
