import { QaPedido } from "../entities/QA.entity";

export abstract class QaPedidoDataSource {
    abstract getAll(): Promise<QaPedido[]>;
    abstract getById(id: number): Promise<QaPedido | null>;
    abstract create(data: Record<string, any>): Promise<QaPedido>;
    abstract update(id: number, data: Record<string, any>): Promise<QaPedido>;
    abstract remove(id: number, usuarioId: number): Promise<QaPedido>; // soft delete (estado=false)

    abstract seedFromSAP(usuarioId: number, produccionId?: number): Promise<{
        procesados: number;
        creadosQA: number;
        creadosLotes: number;
        creadosMuestreo: number;
        errores: string[];
    }>;
}
