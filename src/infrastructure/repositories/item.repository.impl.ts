import { ItemDatasource } from "../../domain/datasources/item.datasource";
import { ItemRepository } from "../../domain/repositories/item.repository";

export class ItemRepositoryImpl implements ItemRepository {
    constructor(private readonly ds: ItemDatasource) { }

    updateStatus(id: number, estaActivo: boolean) {
        return this.ds.updateStatus(id, estaActivo);
    }

    getAll(params?: { nombre?: string; codigo?: string; page?: number; pageSize?: number }) {
        return this.ds.getAll(params);
    }

    setDeudores(productoId: number, deudorIds: number[]) {
        return this.ds.setDeudores(productoId, deudorIds);
    }

    addDeudores(productoId: number, deudorIds: number[]) {
        return this.ds.addDeudores(productoId, deudorIds);
    }

    removeDeudores(productoId: number, deudorIds: number[]) {
        return this.ds.removeDeudores(productoId, deudorIds);
    }

    getActivosByDeudor(deudorId: number, params?: { search?: string; page?: number; pageSize?: number }) {
        return this.ds.getActivosByDeudor(deudorId, params);
    }

    getClassificaciones() {
        return this.ds.getClassificaciones();
    }

}