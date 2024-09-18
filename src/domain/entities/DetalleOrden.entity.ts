import { Pedido } from "./pedido.entity";
import { Producto } from "./Producto.entity";

export class DetalleOrden {
    id: number;
    pedidoId: number;
    productoId: number;
    cantidad: number;
    precio: number;
    
    nombreProducto?: String;
    
    constructor({
        id,
        pedidoId,
        productoId,
        cantidad,
        precio,
        nombreProducto
    }: Partial<DetalleOrden>) {
        
        // Validación de campos obligatorios
        if (
            id === undefined || pedidoId === undefined || productoId === undefined || cantidad === undefined 
            || precio === undefined
        ) {
            throw new Error("Faltan algunos campos requeridos");
        }

        this.id = id;
        this.pedidoId = pedidoId;
        this.productoId = productoId;
        this.cantidad = cantidad;
        this.precio = precio;
        this.nombreProducto = nombreProducto;
    }

    static fromObject(object: { [key: string]: any }): DetalleOrden {
        (object as any).nombreProducto = object.producto.nombre;

        const {
            id,
            pedidoId,
            productoId,
            cantidad,
            precio,
            nombreProducto
        } = object;

        return new DetalleOrden({
            id,
            pedidoId,
            productoId,
            cantidad,
            precio,
            nombreProducto
        });
    }
}
