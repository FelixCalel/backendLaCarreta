import { Item } from '../../../domain/entities/items.entity';
import { ItemRepository } from '../../../domain/repositories/item.repository';
import { GetAllItemUseCase } from '../../../domain/use-case/items/item.case';

export class GetAllItemCase implements GetAllItemUseCase {
    constructor(
        private readonly repository: ItemRepository
    ){}

    execute(): Promise<Item[]> {
        return this.repository.getAll();
    }
}
