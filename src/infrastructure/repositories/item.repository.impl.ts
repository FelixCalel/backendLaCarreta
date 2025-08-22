import { ItemDatasource } from "../../domain/datasources/item.datasource";
import { ItemRepository } from "../../domain/repositories/item.repository";

export class ItemRepositoryImpl implements ItemRepository {
    constructor(private readonly datasource: ItemDatasource) { }

    getAll(params?: { nombre?: string; codigo?: string; page?: number; pageSize?: number }): Promise<any> {
        return this.datasource.getAll(params);
    }
    updateStatus(id: number, estaActivo: boolean): Promise<any> {
        return this.datasource.updateStatus(id, estaActivo);
    }

    // Método para actualizar el deudor de un producto
    updateDeudor(id: number, deuId: number | null): Promise<any> {
        return this.datasource.updateDeudor(id, deuId);
    }

}