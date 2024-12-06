export class DetalleOrden {
    id: number;
    pedidoId: number;
    productoId: number;
    cantidad: number;
    precio: number;

    // Cambiar los tipos deudorId y tiendaId para aceptar null además de undefined
    deudorId?: number | null;
    tiendaId?: number | null;
    nombreDeu: string | null;
    nombreTienda: string | null;

    nombreProducto?: string;
    codigo?: string;
    cantidadDisponible?: string;

    constructor({
        id,
        pedidoId,
        productoId,
        cantidad,
        precio,
        nombreProducto,
        codigo,
        cantidadDisponible,
        deudorId,
        tiendaId,
        nombreDeu,
        nombreTienda,
    }: Partial<DetalleOrden>) {
        if (
            id === undefined || pedidoId === undefined || productoId === undefined || cantidad === undefined || precio === undefined
        ) {
            throw new Error("Faltan algunos campos requeridos");
        }

        this.id = id;
        this.pedidoId = pedidoId;
        this.productoId = productoId;
        this.cantidad = cantidad;
        this.precio = precio;
        this.nombreProducto = nombreProducto;
        this.codigo = codigo;
        this.cantidadDisponible = cantidadDisponible;

        // Asigna los valores de deudorId y tiendaId
        this.deudorId = deudorId ?? null;
        this.tiendaId = tiendaId ?? null;
        this.nombreDeu = nombreDeu?? null;
        this.nombreTienda = nombreTienda?? null;
    }

    static fromObject(object: { [key: string]: any }): DetalleOrden {
        const {
            id,
            pedidoId,
            productoId,
            cantidad,
            precio,
            nombreProducto,
            codigo,
            cantidadDisponible,
            pedido,
            nombreDeu,
            nombreTienda,
        } = object;

        const deudorId = pedido?.deudorId ?? null;
        const tiendaId = pedido?.tiendaId ?? null;

        return new DetalleOrden({
            id,
            pedidoId,
            productoId,
            cantidad,
            precio,
            nombreProducto,
            codigo,
            cantidadDisponible,
            deudorId,
            tiendaId,
            nombreDeu,
            nombreTienda,
        });
    }
}
