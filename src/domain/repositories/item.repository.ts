import { Item } from "../entities/items.entity";

export abstract class ItemRepository {
    abstract updateStatus(id: number, estaActivo: boolean): Promise<Item>;
    abstract getAll(params?: {
        nombre?: string;
        codigo?: string;
        page?: number;
        pageSize?: number;
    }): Promise<Item[]>;

    abstract setDeudores(productoId: number, deudorIds: number[]): Promise<Item>;
    abstract addDeudores(productoId: number, deudorIds: number[]): Promise<Item>;
    abstract removeDeudores(productoId: number, deudorIds: number[]): Promise<Item>;
}
