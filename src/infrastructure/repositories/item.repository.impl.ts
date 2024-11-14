import { ItemDatasource } from "../../domain/datasources/item.datasource";
import { Item } from "../../domain/entities/items.entity";
import { ItemRepository } from "../../domain/repositories/item.repository";

export class ItemRepositoryImpl implements ItemRepository {
    constructor(private readonly datasource: ItemDatasource) {}

    // Método para obtener todos los items
    getAll(): Promise<Item[]> {
        return this.datasource.getAll();
    }
}
