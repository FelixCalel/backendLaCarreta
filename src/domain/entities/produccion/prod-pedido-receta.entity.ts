export class ProdPedidoReceta {
    id: number;
    item: string;
    id_almacen: number;
    almacen_name: string | null;
    descripcion: string | null;
    cantidad_real: number;
    cantidad_base: number;
    cantidad_requerida: number;
    nombre_unidad: string;
    create_at: Date;
    update_at: Date;
    create_by: number | null;
    update_by: number | null;
    state: boolean;
    pedido_produccionid: number;

    constructor(props: Partial<ProdPedidoReceta>) {
        const {
            id,
            item,
            id_almacen,
            almacen_name = null,
            descripcion = null,
            cantidad_real,
            cantidad_base,
            cantidad_requerida,
            nombre_unidad,
            create_at,
            update_at,
            create_by = 1,
            update_by = 1,
            state,
            pedido_produccionid,
        } = props;

        if (
            id === undefined ||
            item === undefined ||
            id_almacen === undefined ||
            descripcion === undefined ||
            cantidad_base === undefined ||
            cantidad_requerida === undefined ||
            nombre_unidad === undefined ||
            create_at === undefined ||
            update_at === undefined ||
            state === undefined ||
            pedido_produccionid === undefined
        ) {
            throw new Error("Faltan algunos campos requeridos");
        }

        this.id = id;
        this.item = item;
        this.id_almacen = id_almacen;
        this.almacen_name = almacen_name;
        this.descripcion = descripcion;
        this.cantidad_real = Number(cantidad_real);
        this.cantidad_base = Number(cantidad_base);
        this.cantidad_requerida = Number(cantidad_requerida);
        this.nombre_unidad = nombre_unidad;
        this.create_at = create_at;
        this.update_at = update_at;
        this.create_by = create_by;
        this.update_by = update_by;
        this.state = state;
        this.pedido_produccionid = pedido_produccionid;
    }

    static fromObject(o: any): ProdPedidoReceta {
        if (o.almacen && !o.almacen_name) {
            o.almacen_name = o.almacen.name ?? null;
        }
        return new ProdPedidoReceta(o);
    }
}
