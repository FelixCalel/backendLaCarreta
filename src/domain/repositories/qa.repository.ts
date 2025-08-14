import { QaAgrupadoPorPedido } from "../entities/qa-grouped.entity";
import { QaPedido } from "../entities/QA.entity";

export interface QaPedidoRepository {
    getAll(): Promise<QaPedido[]>;
    getById(id: number): Promise<QaPedido | null>;
    create(data: Record<string, any>): Promise<QaPedido>;
    update(id: number, data: Record<string, any>): Promise<QaPedido>;
    remove(id: number, usuarioId: number): Promise<QaPedido>;

    getAllGrouped(): Promise<QaAgrupadoPorPedido[]>;

    seedFromSAP(usuarioId: number, produccionId?: number): Promise<{
        procesados: number;
        creadosQA: number;
        creadosLotes: number;
        creadosMuestreo: number;
        errores: string[];
    }>;
}
