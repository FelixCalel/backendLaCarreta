export interface QaItemEnPedido {
    qaId: number;
    muestreoId?: number | null;
    muestreoDecision?: string | null;
    loteId: number;
    tarima: number | null;
    cantidad: number;
    unidadMedida?: string;
    caracteristicas: string;
    observaciones: string | null;
    estado: boolean;
    createdAt: Date;
    updatedAt: Date;
    productoId: number;
    productoCodigo: string;
    productoNombre: string;
}

export interface QaProveedorLite { id: number; nombre: string; }
export interface QaLoteLite { id: number; tarima: number | null; }

export interface QaAgrupadoPorPedidoProps {
    pedidoId: number;
    tienda: string;
    pais: string;
    trazabilidad?: string | null;
    lotes?: QaLoteLite[];
    proveedores?: QaProveedorLite[];
    items: QaItemEnPedido[];
}

export class QaAgrupadoPorPedido implements QaAgrupadoPorPedidoProps {
    pedidoId: number;
    tienda: string;
    pais: string;
    trazabilidad?: string | null;
    lotes?: QaLoteLite[];
    proveedores?: QaProveedorLite[];
    items: QaItemEnPedido[];

    constructor(props: QaAgrupadoPorPedidoProps) {
        this.pedidoId = props.pedidoId;
        this.tienda = props.tienda;
        this.pais = props.pais;
        this.trazabilidad = props.trazabilidad ?? null;
        this.lotes = props.lotes ?? [];
        this.proveedores = props.proveedores ?? [];
        this.items = props.items ?? [];
    }

    addItem(item: QaItemEnPedido) {
        this.items.push(item);
    }

    addLote(l: QaLoteLite) {
        if (!this.lotes) this.lotes = [];
        if (!this.lotes.some(x => x.id === l.id)) this.lotes.push(l);
    }

    addProveedor(p: QaProveedorLite) {
        if (!this.proveedores) this.proveedores = [];
        if (!this.proveedores.some(x => x.id === p.id)) this.proveedores.push(p);
    }

    static fromObject(o: any): QaAgrupadoPorPedido {
        const g = new QaAgrupadoPorPedido({
            pedidoId: Number(o.pedidoId),
            tienda: String(o.tienda ?? ""),
            pais: String(o.pais ?? ""),
            trazabilidad: o.trazabilidad ?? null,
            lotes: (o.lotes ?? []).map((l: any) => ({ id: Number(l.id), tarima: l.tarima != null ? Number(l.tarima) : null })),
            proveedores: (o.proveedores ?? []).map((p: any) => ({ id: Number(p.id), nombre: String(p.nombre ?? "") })),
            items: (o.items ?? []).map((it: any) => ({
                qaId: Number(it.qaId),
                muestreoId: it.muestreoId != null ? Number(it.muestreoId) : null,
                loteId: Number(it.loteId),
                tarima: it.tarima != null ? Number(it.tarima) : null,
                cantidad: Number(it.cantidad ?? 0),
                unidadMedida: it.unidadMedida,
                caracteristicas: String(it.caracteristicas ?? ""),
                observaciones: it.observaciones ?? null,
                estado: Boolean(it.estado ?? true),
                createdAt: new Date(it.createdAt ?? new Date()),
                updatedAt: new Date(it.updatedAt ?? new Date()),
                productoId: Number(it.productoId),
                productoCodigo: String(it.productoCodigo ?? ""),
                productoNombre: String(it.productoNombre ?? ""),
                muestreoDecision: it.muestreoDecision ?? null,
            })),
        });

        return g;
    }
}
