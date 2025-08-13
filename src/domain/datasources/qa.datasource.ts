import { QaPedido } from "../entities/QA.entity";
import { QaAgrupadoPorPedido } from "../entities/qa-grouped.entity";

export interface GetQaGroupedOptions {
    includeLote?: boolean;
    includeProveedor?: boolean;
    proveedorId?: number;
    loteId?: number;
}

export abstract class QaPedidoDataSource {
    abstract getAll(): Promise<QaPedido[]>;
    abstract getAllGrouped(opts?: GetQaGroupedOptions): Promise<QaAgrupadoPorPedido[]>;
    abstract getById(id: number): Promise<QaPedido | null>;
    abstract create(data: Record<string, any>): Promise<QaPedido>;
    abstract update(id: number, data: Record<string, any>): Promise<QaPedido>;
    abstract remove(id: number, usuarioId: number): Promise<QaPedido>;

    abstract seedFromSAP(usuarioId: number, produccionId?: number): Promise<{
        procesados: number;
        creadosQA: number;
        creadosLotes: number;
        creadosMuestreo: number;
        errores: string[];
    }>;
}
