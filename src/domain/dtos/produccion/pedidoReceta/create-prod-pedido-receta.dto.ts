export class CreateProdPedidoRecetaDto {
    constructor(
        public item: string,
        public id_almacen: number,
        public descripcion: string | null,
        public cantidad_real: number,
        public cantidad_base: number,
        public cantidad_requerida: number,
        public nombre_unidad: string,
        public create_by: number,
        public update_by: number,
        public state: boolean,
        public pedido_produccionid: number,
        public create_at: Date,
        public update_at: Date,
    ) { }

    static create(props: { [key: string]: any }): [string?, CreateProdPedidoRecetaDto?] {
        const errores: string[] = [];

        const {
            item,
            id_almacen,
            descripcion = null,
            cantidad_base,
            cantidad_requerida,
            nombre_unidad,
            create_by = 1,
            update_by = 1,
            state = true,
            pedido_produccionid,
        } = props;

        if (!item) errores.push('El campo "item" es obligatorio.');
        if (id_almacen === undefined) errores.push('El campo "id_almacen" es obligatorio.');
        if (cantidad_base === undefined) errores.push('El campo "cantidad_base" es obligatorio.');
        if (cantidad_requerida === undefined) errores.push('El campo "cantidad_requerida" es obligatorio.');
        if (!nombre_unidad) errores.push('El campo "nombre_unidad" es obligatorio.');
        if (pedido_produccionid === undefined) errores.push('El campo "pedido_produccionid" es obligatorio.');

        if (errores.length) return [errores.join(', '), undefined];

        const now = new Date();

        return [
            undefined,
            new CreateProdPedidoRecetaDto(
                item,
                Number(id_almacen),
                descripcion,
                Number(cantidad_base),
                Number(cantidad_requerida),
                Number(cantidad_requerida),
                nombre_unidad,
                Number(create_by),
                Number(update_by),
                Boolean(state),
                Number(pedido_produccionid),
                now,
                now,
            ),
        ];
    }

    toPlainObject() {
        return {
            item: this.item,
            id_almacen: this.id_almacen,
            descripcion: this.descripcion,
            cantidad_base: this.cantidad_base,
            cantidad_real: this.cantidad_real,
            cantidad_requerida: this.cantidad_requerida,
            nombre_unidad: this.nombre_unidad,
            create_by: this.create_by,
            update_by: this.update_by,
            state: this.state,
            pedido_produccionid: this.pedido_produccionid,
            create_at: this.create_at,
            update_at: this.update_at,
        };
    }
}
