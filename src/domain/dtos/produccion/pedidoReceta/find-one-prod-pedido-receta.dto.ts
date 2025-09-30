export class FindOneProdPedidoRecetaDto {
    constructor(
        public readonly id: number,
        public readonly id_almacen?: number,
    ) { }

    static create(props: { id?: any, id_almacen?: any }): [string?, FindOneProdPedidoRecetaDto?] {
        const { id, id_almacen } = props;
        if (id === undefined) return ['El ID es requerido'];
        if (isNaN(Number(id))) return ['El ID debe ser un número'];

        let warehouseId: number | undefined = undefined;
        if (id_almacen !== undefined) {
            if (isNaN(Number(id_almacen))) return ['El ID de almacén debe ser un número'];
            warehouseId = Number(id_almacen);
        }

        return [undefined, new FindOneProdPedidoRecetaDto(Number(id), warehouseId)];
    }
}
