import { compareSync } from 'bcryptjs';
export class DetalleOrden {
    id: number;
    pedidoId: number;
    productoId: number;
    cantidad: number;
    cant_compra?: number;
    cant_recibido?: number;
    fecha_ingreso?: Date;
    precio: number;
    proveedorId?: number;
    comentarioDisplay?: string | null;
    fechaOrdenDisplay?: Date | null;
    deudorId?: number | null;
    tiendaId?: number | null;
    nombreProducto?: string;
    codigo?: string;
    cantidadDisponible?: string;
    nombreProveedor?: string;

    constructor({
        id,
        pedidoId,
        productoId,
        cantidad,
        cant_compra = 0,
        cant_recibido = 0,
        fecha_ingreso = new Date(),
        precio,
        nombreProducto,
        codigo,
        cantidadDisponible,
        deudorId,
        tiendaId,
        proveedorId,
        comentarioDisplay = null,
        fechaOrdenDisplay = null,
        nombreProveedor,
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
        this.cant_compra = cant_compra;
        this.cant_recibido = cant_recibido;
        this.fecha_ingreso = fecha_ingreso;
        this.precio = precio;
        this.nombreProducto = nombreProducto;
        this.codigo = codigo;
        this.cantidadDisponible = cantidadDisponible;
        this.deudorId = deudorId ?? null;
        this.tiendaId = tiendaId ?? null;
        this.proveedorId = proveedorId;
        this.nombreProveedor = nombreProveedor;
        this.comentarioDisplay = comentarioDisplay;
        this.fechaOrdenDisplay = fechaOrdenDisplay;
    }

    static fromObject(object: { [key: string]: any }): DetalleOrden {
        const {
            id,
            pedidoId,
            productoId,
            cantidad,
            cant_compra,
            cant_recibido,
            fecha_ingreso,
            precio,
            proveedorId,
            cantidadDisponible,
            pedido,
            comentarioDisplay,
            fechaOrdenDisplay,
            nombreProveedor,
        } = object;

        // Soporte para respuestas planas (JOIN SQL) y anidadas (Prisma include)
        const nombreProducto = object.nombreProducto ?? object.producto?.nombre;
        const codigo = object.codigo ?? object.producto?.codigo;

        const deudorId = pedido?.deudorId ?? null;
        const tiendaId = pedido?.tiendaId ?? null;

        return new DetalleOrden({
            id,
            pedidoId,
            productoId,
            cantidad,
            cant_compra,
            cant_recibido,
            fecha_ingreso,
            precio,
            nombreProducto,
            codigo,
            cantidadDisponible,
            deudorId,
            tiendaId,
            proveedorId,
            comentarioDisplay,
            fechaOrdenDisplay,
            nombreProveedor,
        });
    }
}
