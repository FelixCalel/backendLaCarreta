import { Pedido } from "./pedido.entity";
import { Producto } from "./Producto.entity";

export class DetalleOrden {
    id: number;
    pedidoId: number;
    productoId: number;
    cantidad: number;
    precio: number;
    
    nombreProducto?: String;
    codigo?: String;
    cantidadDisponible?: String;
    
    constructor({
        id,
        pedidoId,
        productoId,
        cantidad,
        precio,
        nombreProducto,
        codigo,
        cantidadDisponible,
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
        this.codigo = codigo;
        this.cantidadDisponible = cantidadDisponible;
    }

    static fromObject(object: { [key: string]: any }): DetalleOrden {
        (object as any).nombreProducto = object.producto.nombre;
        (object as any).codigo = object.producto.codigo;
        (object as any).cantidadDisponible = object.producto.cantidadDisponible;

        const {
            id,
            pedidoId,
            productoId,
            cantidad,
            precio,
            nombreProducto,
            codigo,
            cantidadDisponible,
        } = object;

        return new DetalleOrden({
            id,
            pedidoId,
            productoId,
            cantidad,
            precio,
            nombreProducto,
            codigo,
            cantidadDisponible,
        });
    }
}
