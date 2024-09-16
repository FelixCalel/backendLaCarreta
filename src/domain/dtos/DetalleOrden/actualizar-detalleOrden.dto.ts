export class UpdateDetalleOrdenDto {
    constructor(
        public id: number,
        public pedidoId?: number,  
        public productoId?: number,  
        public cantidad?: number,
        public precio?: number, 
    ) {}

    static create(props: { [key: string]: any }): [string?, UpdateDetalleOrdenDto?] {
        if (!props.id) {
            return ['El ID del detalle de la orden es obligatorio.', undefined];
        }

        return [undefined, new UpdateDetalleOrdenDto(
            props.id,
            props.pedidoId,
            props.productoId,
            props.cantidad,
            props.precio,
        )];
    }
}
