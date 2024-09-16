export class GetDetalleOrdenDto {
    constructor(
        public id: number,
        public pedidoId: number,
        public productoId: number,
        public cantidad: number,
        public precio: number,
    ) {}

    static fromEntity(detalleOrden: { [key: string]: any }): GetDetalleOrdenDto {
        return new GetDetalleOrdenDto(
            detalleOrden.id,
            detalleOrden.pedidoId,
            detalleOrden.productoId,
            detalleOrden.cantidad,
            detalleOrden.precio,
        );
    }
}
