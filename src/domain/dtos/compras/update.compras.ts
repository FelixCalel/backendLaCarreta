export class UpdateComprasDto {
    public readonly id: number;
    public readonly productoId?: number;
    public readonly codigo?: string;
    public readonly nombre?: string;
    public readonly deudorId?: number;
    public readonly proveedorId: number | number[] | null;
    public readonly cantidad?: number;
    public readonly cantidadAsignada?: number;
    public readonly pedido_venta?: number;
    public readonly pedido_compra?: number;
    public readonly estado?: boolean;
    public readonly fechaIngreso?: Date | string;

    private constructor(
        id: number,
        productoId?: number,
        codigo?: string,
        nombre?: string,
        deudorId?: number,
        proveedorId?: number | number[],
        cantidad?: number,
        cantidadAsignada?: number,
        pedido_venta?: number,
        pedido_compra?: number,
        estado?: boolean,
        fechaIngreso?: Date,
    ) {
        this.id = id;
        this.productoId = productoId;
        this.codigo = codigo;
        this.nombre = nombre;
        this.deudorId = deudorId;
        this.proveedorId = proveedorId ?? null;
        this.cantidad = cantidad;
        this.cantidadAsignada = cantidadAsignada;
        this.pedido_venta = pedido_venta;
        this.pedido_compra = pedido_compra;
        this.estado = estado;
        this.fechaIngreso = fechaIngreso;
    }

    public static create(input: any): [string | null, UpdateComprasDto | null] {
        const {
            id,
            productoId,
            codigo,
            nombre,
            deudorId,
            proveedorId,
            cantidad,
            cantidadAsignada,
            pedido_venta,
            pedido_compra,
            estado,
            fechaIngreso,
        } = input;

        if (!id) {
            return ['ID es requerido', null];
        }

        if (productoId && isNaN(Number(productoId))) {
            return ['productoId debe ser un número válido', null];
        }
        if (deudorId && isNaN(Number(deudorId))) {
            return ['deudorId debe ser un número válido', null];
        }
        if (proveedorId && Array.isArray(proveedorId) && proveedorId.some(id => isNaN(Number(id)))) {
            return ['proveedorId debe ser un número o un arreglo de números válidos', null];
        }
        if (cantidad && isNaN(Number(cantidad))) {
            return ['cantidad debe ser un número válido', null];
        }
        if (pedido_venta && isNaN(Number(pedido_venta))) {
            return ['pedidoVenta debe ser un número válido', null];
        }
        if (pedido_compra && isNaN(Number(pedido_compra))) {
            return ['pedidoCompra debe ser un número válido', null];
        }

        return [
            null,
            new UpdateComprasDto(
                id,
                productoId,
                codigo,
                nombre,
                deudorId,
                proveedorId,
                cantidad,
                cantidadAsignada,
                pedido_venta,
                pedido_compra,
                estado,
                fechaIngreso,
            )
        ];
    }
}
