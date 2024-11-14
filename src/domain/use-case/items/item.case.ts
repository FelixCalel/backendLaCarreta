import { Item } from "../../entities/items.entity";



export interface GetAllItemUseCase {
    execute(): Promise<Item[]>;
}

