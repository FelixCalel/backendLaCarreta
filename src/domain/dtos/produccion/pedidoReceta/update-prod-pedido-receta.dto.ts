export class UpdateProdPedidoRecetaDto {
    constructor(
        public id: number,
        public item?: string,
        public id_almacen?: number,
        public descripcion?: string | null,
        public cantidad_real?: number,
        public cantidad_base?: number,
        public cantidad_requerida?: number,
        public nombre_unidad?: string,
        public create_by?: number,
        public update_by?: number,
        public state?: boolean,
        public pedido_produccionid?: number,
        public create_at?: Date,
        public update_at?: Date,
        public mpUtilizada?: number,
        public mp1ra?: number,
        public mp2da?: number,
        public mp3ra?: number,
    ) { }

    get values() {
        const obj: { [key: string]: any } = {};
        if (this.item !== undefined) obj.item = this.item;
        if (this.id_almacen !== undefined) obj.id_almacen = this.id_almacen;
        if (this.descripcion !== undefined) obj.descripcion = this.descripcion;
        if (this.cantidad_real !== undefined) obj.cantidad_real = this.cantidad_real;
        if (this.cantidad_base !== undefined) obj.cantidad_base = this.cantidad_base;
        if (this.cantidad_requerida !== undefined) obj.cantidad_requerida = this.cantidad_requerida;
        if (this.nombre_unidad !== undefined) obj.nombre_unidad = this.nombre_unidad;
        if (this.create_by !== undefined) obj.create_by = this.create_by;
        if (this.update_by !== undefined) obj.update_by = this.update_by;
        if (this.state !== undefined) obj.state = this.state;
        if (this.pedido_produccionid !== undefined) obj.pedido_produccionid = this.pedido_produccionid;
        if (this.create_at !== undefined) obj.create_at = this.create_at;
        if (this.update_at !== undefined) obj.update_at = this.update_at;
        if (this.mpUtilizada !== undefined) obj.mpUtilizada = this.mpUtilizada;
        if (this.mp1ra !== undefined) obj.mp1ra = this.mp1ra;
        if (this.mp2da !== undefined) obj.mp2da = this.mp2da;
        if (this.mp3ra !== undefined) obj.mp3ra = this.mp3ra;
        return obj;
    }

    static create(props: { [key: string]: any }): [string?, UpdateProdPedidoRecetaDto?] {
        const {
            id,
            item,
            id_almacen,
            descripcion,
            cantidad_real,
            cantidad_base,
            cantidad_requerida,
            nombre_unidad,
            create_by,
            update_by,
            state,
            pedido_produccionid,
            create_at,
            update_at,
            mpUtilizada,
            mp1ra,
            mp2da,
            mp3ra,
        } = props;

        if (id === undefined || isNaN(Number(id))) {
            return ['id no es un número válido', undefined];
        }

        const newUpdatedAt = new Date();
        props.update_at = newUpdatedAt;

        return [
            undefined,
            new UpdateProdPedidoRecetaDto(
                Number(id),
                item,
                id_almacen !== undefined ? Number(id_almacen) : undefined,
                descripcion,
                cantidad_real !== undefined ? Number(cantidad_real) : undefined,
                cantidad_base !== undefined ? Number(cantidad_base) : undefined,
                cantidad_requerida !== undefined ? Number(cantidad_requerida) : undefined,
                nombre_unidad,
                create_by !== undefined ? Number(create_by) : undefined,
                update_by !== undefined ? Number(update_by) : undefined,
                state !== undefined ? Boolean(state) : undefined,
                pedido_produccionid !== undefined ? Number(pedido_produccionid) : undefined,
                create_at,
                props.update_at,
                mpUtilizada !== undefined ? Number(mpUtilizada) : undefined,
                mp1ra !== undefined ? Number(mp1ra) : undefined,
                mp2da !== undefined ? Number(mp2da) : undefined,
                mp3ra !== undefined ? Number(mp3ra) : undefined,
            ),
        ];
    }
}

