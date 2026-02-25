

export class CreateProdPedidoRecetaDto {
    private constructor(
        public readonly pedido_produccionid: number,
        public readonly item: string,
        public readonly descripcion: string,
        public readonly cantidad_base: number,
        public readonly cantidad_requerida: number,
        public readonly nombre_unidad: string,
        public readonly id_almacen: number,
        public readonly mpUtilizada: number | null,
    ) { }

    static create(props: { [key: string]: any }): [string?, CreateProdPedidoRecetaDto?] {
        const {
            pedido_produccionid,
            item,
            descripcion,
            cantidad_base,
            cantidad_requerida,
            nombre_unidad,
            id_almacen,
            mpUtilizada,
        } = props;

        if (!pedido_produccionid || isNaN(Number(pedido_produccionid))) return ['El ID del pedido de producción es requerido y debe ser un número'];
        if (!item) return ['El código del item es requerido'];
        if (!descripcion) return ['La descripción es requerida'];
        if (cantidad_base === undefined || isNaN(Number(cantidad_base))) return ['La cantidad base es requerida y debe ser un número'];
        if (cantidad_requerida === undefined || isNaN(Number(cantidad_requerida))) return ['La cantidad requerida es requerida y debe ser un número'];
        if (!nombre_unidad) return ['La unidad de medida es requerida'];
        if (!id_almacen || isNaN(Number(id_almacen))) return ['El ID del almacén es requerido y debe ser un número'];

        return [undefined, new CreateProdPedidoRecetaDto(
            Number(pedido_produccionid),
            item,
            descripcion,
            Number(cantidad_base),
            Number(cantidad_requerida),
            nombre_unidad,
            Number(id_almacen),
            mpUtilizada ? Number(mpUtilizada) : null,
        )];
    }
}
