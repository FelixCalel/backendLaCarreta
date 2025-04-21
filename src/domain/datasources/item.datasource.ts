import { Item } from "../entities/items.entity";

export abstract class ItemDatasource {
    abstract getAll(params?: { nombre?: string; codigo?: string; page?: number; pageSize?: number }): Promise<Item[]>;
}
