import { Item } from "../entities/items.entity";

export abstract class ItemRepository {
    abstract updateStatus(id: number, estaActivo: boolean): Promise<Item>;
    abstract getAll(params?: {
        nombre?: string;
        codigo?: string;
        page?: number;
        pageSize?: number;
    }): Promise<{ items: Item[]; totalItems: number }>;

    abstract setDeudores(productoId: number, deudorIds: number[]): Promise<Item>;
    abstract addDeudores(productoId: number, deudorIds: number[]): Promise<Item>;
    abstract removeDeudores(productoId: number, deudorIds: number[]): Promise<Item>;
    abstract getClassificaciones(): Promise<{
        empaques: string[];
        marcas: string[];
        tipos: string[];
        grupos: string[];
        subgrupos: string[];
    }>;
}
