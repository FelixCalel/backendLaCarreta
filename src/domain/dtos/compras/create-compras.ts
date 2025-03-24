export class CreateComprasDto {
    constructor(
        public productoId: number,
        public codigo: string,
        public nombre: string,
        public deudorId: number,
        public proveedorId: number | null | undefined,  // Cambié esto para permitir null o undefined
        public cantidad: number,
        public pedido_venta: number,
        public pedido_compra: number,
        public estado: boolean,
        public nombreProveedor: string,
        public fecha: Date,
    ) { }

    static create(props: { [key: string]: any }): [string?, CreateComprasDto?] {
        let errores: string[] = [];
        // Validaciones obligatorias
        if (!props.nombre) {
            errores.push("El nombre es obligatorio.");
        }
        if (!props.productoId || isNaN(Number(props.productoId))) {
            errores.push("El productoId es obligatorio y debe ser un número.");
        }
        if (!props.codigo) {
            errores.push("El código es obligatorio.");
        }
        if (!props.deudorId || isNaN(Number(props.deudorId))) {
            errores.push("El deudorId es obligatorio y debe ser un número.");
        }
        if (props.proveedorId !== undefined && props.proveedorId !== null && isNaN(Number(props.proveedorId))) {
            // Ahora verificamos si proveedorId no es null ni undefined antes de validarlo como número
            errores.push("El proveedorId debe ser un número o estar vacío.");
        }
        if (!props.cantidad || isNaN(Number(props.cantidad))) {
            errores.push("La cantidad es obligatoria y debe ser un número.");
        }
        if (!props.pedido_venta || isNaN(Number(props.pedido_venta))) {
            errores.push("El pedidoVenta es obligatorio y debe ser un número.");
        }
        if (!props.pedido_compra || isNaN(Number(props.pedido_compra))) {
            errores.push("El pedidoCompra es obligatorio y debe ser un número.");
        }
        if (typeof props.estado !== "boolean") {
            errores.push("El estado es obligatorio y debe ser un valor booleano.");
        }
        if (errores.length > 0) {
            return [errores.join(", "), undefined];
        }

        const {
            productoId,
            codigo,
            nombre,
            deudorId,
            proveedorId,
            cantidad,
            pedido_venta,
            pedido_compra,
            nombreProveedor,
            estado
        } = props;
        const fecha = new Date();

        return [
            undefined,
            new CreateComprasDto(
                productoId,
                codigo,
                nombre,
                deudorId,
                proveedorId ?? undefined,  // Aseguramos que proveedorId sea undefined si es null
                cantidad,
                pedido_venta,
                pedido_compra,
                estado,
                nombreProveedor,
                fecha,
            )
        ];
    }

    toPlainObject() {
        return {
            productoId: this.productoId,
            codigo: this.codigo,
            nombre: this.nombre,
            deudorId: this.deudorId,
            proveedorId: this.proveedorId ?? null,  // Si proveedorId es undefined, lo convertimos en null
            cantidad: this.cantidad,
            pedido_venta: this.pedido_venta,
            pedido_compra: this.pedido_compra,
            estado: this.estado,
            nombreProveedor: this.nombreProveedor,
            fecha: this.fecha,
        };
    }
}
