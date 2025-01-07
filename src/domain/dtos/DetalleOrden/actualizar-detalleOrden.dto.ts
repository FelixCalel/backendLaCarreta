export class UpdateDetalleOrdenDto {
    constructor(
        public id: number,
        public pedidoId?: number,  
        public cantidad?: number,
        public cant_recibido: number = 0,
        public cant_compra: number = 0,
        public fecha_ingreso: Date = new Date(),
    ) {}

    static create(props: { [key: string]: any }): [string?, UpdateDetalleOrdenDto?] {
        if (!props.id) {
            return ['El ID del detalle de la orden es obligatorio.', undefined];
        }
        if (props.cantidad === undefined) {
            return ['La cantidad es obligatoria.', undefined];
        }
        return [undefined, new UpdateDetalleOrdenDto(
            props.id,
            props.pedidoId,
            props.cantidad,
            props.cant_recibido ?? 0,
            props.cant_compra ?? 0,
            props.fecha_ingreso ?? new Date(),
        )];
    }
}
