import { Item } from '../../entities/items.entity';
import { ItemRepository } from '../../repositories/item.repository';
import { GetAllItemUseCase } from './item.interface';

export interface GetAllItemsParams {
    nombre?: string;
    codigo?: string;
    page?: number;
    pageSize?: number;
}

export class GetAllItemCase implements GetAllItemUseCase {
    constructor(private readonly repository: ItemRepository) { }

    execute(params: GetAllItemsParams): Promise<{ items: Item[]; totalItems: number }> {
        return this.repository.getAll(params);
    }
}