import { ItemDatasource } from "../../domain/datasources/item.datasource";
import { ItemRepository } from "../../domain/repositories/item.repository";

export class ItemRepositoryImpl implements ItemRepository {
    constructor(private readonly datasource: ItemDatasource) { }

    getAll(params?: { nombre?: string; codigo?: string; page?: number; pageSize?: number }): Promise<any> {
        return this.datasource.getAll(params);
    }
}