import { Item } from "../entities/items.entity";

export abstract class ItemDatasource {

    abstract updateStatus(id: number, estaActivo: boolean): Promise<Item>;
    abstract updateDeudor(id: number, deuId: number | null): Promise<Item>;
    abstract getAll(params?: { nombre?: string; codigo?: string; page?: number; pageSize?: number }): Promise<Item[]>;
}
