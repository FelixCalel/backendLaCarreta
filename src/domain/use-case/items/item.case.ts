import { Item } from "../../entities/items.entity";

export interface GetAllItemUseCase {
    execute(params?: { nombre?: string; codigo?: string; page?: number; pageSize?: number }): Promise<Item[]>;
}
