export interface QaPedidoProps {
    id: number;
    pedidoProduccionId: number;
    loteId: number;
    caracteristicas: string;
    cantidad: number;
    id_unidadMedida: number;
    observaciones?: string | null;
    estado: boolean;
    muestreoId?: number | null;
    createdBy: number;
    updatedBy: number;
    createdAt: Date;
    updatedAt: Date;
    unidadMedidaNombre?: string;
    loteTarima?: number;
}

export class QaPedido {
    id: number;
    pedidoProduccionId: number;
    loteId: number;
    caracteristicas: string;
    cantidad: number;
    id_unidadMedida: number;
    observaciones?: string | null;
    estado: boolean;
    muestreoId?: number | null;
    createdBy: number;
    updatedBy: number;
    createdAt: Date;
    updatedAt: Date;
    unidadMedidaNombre?: string;
    loteTarima?: number;

    constructor(props: QaPedidoProps) {
        const required: (keyof QaPedidoProps)[] = [
            "id", "pedidoProduccionId", "loteId",
            "caracteristicas", "cantidad", "id_unidadMedida",
            "estado", "createdBy", "updatedBy", "createdAt", "updatedAt"
        ];

        for (const k of required) {
            if ((props as any)[k] === undefined || (props as any)[k] === null) {
                throw new Error(`QaPedido: falta el campo requerido "${k}"`);
            }
        }

        this.id = props.id;
        this.pedidoProduccionId = props.pedidoProduccionId;
        this.loteId = props.loteId;
        this.caracteristicas = props.caracteristicas;
        this.cantidad = props.cantidad;
        this.id_unidadMedida = props.id_unidadMedida;
        this.observaciones = props.observaciones ?? null;
        this.estado = props.estado;
        this.muestreoId = props.muestreoId ?? null;
        this.createdBy = props.createdBy;
        this.updatedBy = props.updatedBy;
        this.createdAt = new Date(props.createdAt);
        this.updatedAt = new Date(props.updatedAt);
        this.unidadMedidaNombre = props.unidadMedidaNombre;
        this.loteTarima = props.loteTarima;
    }

    static fromObject(object: { [key: string]: any }): QaPedido {
        return new QaPedido({
            id: Number(object.id),
            pedidoProduccionId: Number(object.pedidoProduccionId ?? object.pedidoId), // por si viene con el alias de la DB
            loteId: Number(object.loteId),
            caracteristicas: String(object.caracteristicas ?? ""),
            cantidad: Number(object.cantidad ?? 0),
            id_unidadMedida: Number(object.id_unidadMedida),
            observaciones: object.observaciones ?? null,
            estado: Boolean(object.estado ?? true),
            muestreoId: object.muestreoId !== undefined ? Number(object.muestreoId) : null,
            createdBy: Number(object.createdBy),
            updatedBy: Number(object.updatedBy),
            createdAt: new Date(object.createdAt ?? new Date()),
            updatedAt: new Date(object.updatedAt ?? new Date()),
            unidadMedidaNombre: object.unidadMedidaNombre,
            loteTarima: object.loteTarima,
        });
    }


    static fromPrisma(row: any): QaPedido {
        return new QaPedido({
            id: Number(row.id),
            pedidoProduccionId: Number(row.pedidoProduccionId ?? row.pedidoId),
            loteId: Number(row.loteId),
            caracteristicas: String(row.caracteristicas ?? ""),
            cantidad: Number(row.cantidad ?? 0),
            id_unidadMedida: Number(row.id_unidadMedida),
            observaciones: row.observaciones ?? null,
            estado: Boolean(row.estado ?? true),
            muestreoId: row.muestreoId !== undefined ? Number(row.muestreoId) : null,
            createdBy: Number(row.createdBy),
            updatedBy: Number(row.updatedBy),
            createdAt: new Date(row.createdAt ?? new Date()),
            updatedAt: new Date(row.updatedAt ?? new Date()),

            unidadMedidaNombre: row.unidadMedida?.unidad,
            loteTarima: row.lote?.tarima,
        });
    }

    toPersistence(): Record<string, any> {
        return {
            id: this.id,
            pedidoProduccionId: this.pedidoProduccionId,
            loteId: this.loteId,
            caracteristicas: this.caracteristicas,
            cantidad: this.cantidad,
            id_unidadMedida: this.id_unidadMedida,
            observaciones: this.observaciones ?? null,
            estado: this.estado,
            muestreoId: this.muestreoId ?? null,
            createdBy: this.createdBy,
            updatedBy: this.updatedBy,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt,
        };
    }
}
