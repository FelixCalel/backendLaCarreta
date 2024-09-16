export class CreateDetalleOrdenDto {
    constructor(
        public pedidoId: number,
        public productoId: number,
        public cantidad: number,
        public precio: number, 
    ) {}

    static create(props: { [key: string]: any }): [string?, CreateDetalleOrdenDto?] {
        let errores: string[] = [];

        if (!props.pedidoId) {
            errores.push('El ID del pedido es obligatorio.');
        }
        if (!props.productoId) {
            errores.push('El ID del producto es obligatorio.');
        }
        if (!props.cantidad || props.cantidad <= 0) {
            errores.push('La cantidad debe ser mayor que cero.');
        }
        if (!props.precio || props.precio <= 0) {
            errores.push('El precio debe ser mayor que cero.');
        }

        if (errores.length > 0) {
            return [errores.join(', '), undefined];
        }

        return [undefined, new CreateDetalleOrdenDto(
            props.pedidoId,
            props.productoId,
            props.cantidad,
            props.precio,
        )];
    }
}
