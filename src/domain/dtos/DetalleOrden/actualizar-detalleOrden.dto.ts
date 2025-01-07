export class UpdateDetalleOrdenDto {
    constructor(
        public id: number,
        public pedidoId?: number,  
        public cantidad?: number,
        public cant_recibido?: number,
        public cant_compra?: number,
        public fecha_ingreso?: Date,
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
            props.cant_recibido,
            props.cant_compra,
            props.fecha_ingreso,
        )];
    }
}
