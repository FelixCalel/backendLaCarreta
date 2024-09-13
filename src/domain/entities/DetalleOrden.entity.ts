import { Pedido } from "./pedido.entity";
import { Producto } from "./Producto.entity";

export class DetalleOrden {
    id: number;
    pedidoId: number;
    productoId: number;
    cantidad: number;
    precio: number;
    estaActivo: boolean;
    creadoEl: Date;
    actualizadoEl: Date;
    
    // Relaciones
    pedido?: Pedido;
    producto?: Producto;

    constructor({
        id,
        pedidoId,
        productoId,
        cantidad,
        precio,
        estaActivo,
        creadoEl,
        actualizadoEl,
        pedido,
        producto
    }: Partial<DetalleOrden>) {
        
        // Validación de campos obligatorios
        if (
            id === undefined || pedidoId === undefined || productoId === undefined || cantidad === undefined 
            || precio === undefined || estaActivo === undefined || creadoEl === undefined || actualizadoEl === undefined
        ) {
            throw new Error("Faltan algunos campos requeridos");
        }

        this.id = id;
        this.pedidoId = pedidoId;
        this.productoId = productoId;
        this.cantidad = cantidad;
        this.precio = precio;
        this.estaActivo = estaActivo;
        this.creadoEl = creadoEl;
        this.actualizadoEl = actualizadoEl;
        this.pedido = pedido;
        this.producto = producto;
    }

    static fromObject(object: { [key: string]: any }): DetalleOrden {
        const {
            id,
            pedidoId,
            productoId,
            cantidad,
            precio,
            estaActivo,
            creadoEl,
            actualizadoEl,
            pedido,
            producto
        } = object;

        return new DetalleOrden({
            id,
            pedidoId,
            productoId,
            cantidad,
            precio,
            estaActivo,
            creadoEl,
            actualizadoEl,
            pedido,
            producto
        });
    }
}
