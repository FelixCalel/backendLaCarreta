import { QaPedidoDataSource } from "../../domain/datasources/qa.datasource";
import { QaAgrupadoPorPedido } from "../../domain/entities/qa-grouped.entity";
import { QaPedido } from "../../domain/entities/QA.entity";
import { QaPedidoRepository } from "../../domain/repositories/qa.repository";


export class QaPedidoRepositoryImpl implements QaPedidoRepository {
    constructor(private readonly ds: QaPedidoDataSource) { }

    getAll(): Promise<QaPedido[]> { return this.ds.getAll(); }
    getById(id: number): Promise<QaPedido | null> { return this.ds.getById(id); }
    create(data: Record<string, any>): Promise<QaPedido> { return this.ds.create(data); }
    update(id: number, data: Record<string, any>): Promise<QaPedido> { return this.ds.update(id, data); }
    remove(id: number, usuarioId: number): Promise<QaPedido> { return this.ds.remove(id, usuarioId); }
    getAllGrouped(): Promise<QaAgrupadoPorPedido[]> {
        return this.ds.getAllGrouped();
    }
    seedFromSAP(usuarioId: number, produccionId?: number) {
        return this.ds.seedFromSAP(usuarioId, produccionId);
    }
}
