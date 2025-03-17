export class Compras {
    id: number;
    productoId: number;
    codigo: string;
    nombre: string;
    deudorId: number;
    proveedorId: number | number[];
    cantidad?: number;
    pedido_venta?: number;
    pedido_compra?: number;
    estado: boolean;
    fecha: Date;
    fechaIngreso?: Date;
    nombreDeu: string;
    nombreCorrelativo: string;
    nombreProveedor?: string;
    fechaOrden?: Date;
    cantidadAsignada?: number;
    nombreTienda?: string;

    // Agregamos el campo exportado para manejar la lógica de exportación
    exportado: boolean;

    constructor({
        id,
        productoId,
        codigo,
        nombre,
        deudorId,
        proveedorId,
        cantidad,
        pedido_venta,
        pedido_compra,
        estado = true,
        nombreDeu,
        nombreCorrelativo,
        nombreProveedor,
        fechaOrden,
        cantidadAsignada,
        nombreTienda,
        fechaIngreso,
        fecha = new Date(),
        exportado = false, // Inicializamos exportado en false
    }: Partial<Compras>) {
        if (id === undefined) throw new Error("El campo 'id' es requerido.");
        if (productoId === undefined) throw new Error("El campo 'productoId' es requerido.");
        if (codigo === undefined) throw new Error("El campo 'codigo' es requerido.");
        if (nombre === undefined) throw new Error("El campo 'nombre' es requerido.");
        if (deudorId === undefined) throw new Error("El campo 'deudorId' es requerido.");

        this.id = id;
        this.productoId = productoId;
        this.codigo = codigo;
        this.nombre = nombre;
        this.deudorId = deudorId;
        this.proveedorId = proveedorId ?? 0;
        this.cantidad = cantidad;
        this.pedido_venta = pedido_venta;
        this.pedido_compra = pedido_compra;
        this.estado = estado;
        this.fecha = fecha;
        this.nombreDeu = nombreDeu ?? '';
        this.nombreCorrelativo = nombreCorrelativo ?? '';
        this.nombreProveedor = nombreProveedor ?? '';
        this.cantidadAsignada = cantidadAsignada;
        this.fechaOrden = fechaOrden;
        this.nombreTienda = nombreTienda;
        this.fechaIngreso = fechaIngreso;
        this.exportado = exportado; // Asignamos el valor de exportado
    }

    static fromJson(json: Partial<Compras>): Compras {
        return new Compras(json);
    }

    public static fromObject(object: { [key: string]: any }): Compras {
        return new Compras({
            id: object.id,
            productoId: object.productoId,
            codigo: object.codigo,
            nombre: object.nombre,
            deudorId: object.deudorId,
            proveedorId: object.proveedorId,
            cantidad: object.cantidad,
            pedido_venta: object.pedido_venta,
            pedido_compra: object.pedido_compra,
            estado: object.estado,
            fecha: object.fecha,
            nombreDeu: object.nombreDeu,
            nombreCorrelativo: object.nombreCorrelativo,
            nombreProveedor: object.nombreProveedor,
            cantidadAsignada: object.cantidadAsignada,
            fechaOrden: object.fechaOrden,
            nombreTienda: object.nombreTienda,
            fechaIngreso: object.fechaIngreso,
            exportado: object.exportado, // Asignamos la propiedad exportado
        });
    }
}
