import { Item } from "../entities/items.entity";

// Agregamos parámetros opcionales al método getAll.
export abstract class ItemRepository {
    abstract getAll(params?: { nombre?: string; codigo?: string; page?: number; pageSize?: number }): Promise<Item[]>;
}