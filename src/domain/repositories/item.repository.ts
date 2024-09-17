import { Item } from "../entities/items.entity";


export abstract class ItemRepository {

    // Método para obtener todos los items (puede incluir filtros opcionales)
    abstract getAll(): Promise<Item[]>;
}
