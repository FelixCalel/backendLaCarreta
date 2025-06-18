export class CreatePedidosDto {
    constructor(
        public ciudadId: number,
        public deudorId: number,
        public tiendaId: number,
        public usuarioId: number | null,
        public estadoId: number,
        public comentario: string,
        public fechaOrden: Date
    ) { }

    static create(props: { [key: string]: any }): [string?, CreatePedidosDto?] {
        let errores: string[] = [];

        if (!props.ciudadId) {
            errores.push('El ID de la ciudad es obligatorio.');
        }
        if (!props.deudorId) {
            errores.push('El ID del deudor es obligatorio.');
        }
        if (!props.tiendaId) {
            errores.push('El ID de la tienda es obligatorio.');
        }
        if (props.estadoId === undefined || props.estadoId === null) {
            errores.push('El estado del pedido es obligatorio.');
        }
        if (props.comentario === undefined || props.comentario === null) {
            errores.push('El comentario debe ser obligatorio.');
        }

        if (errores.length > 0) {
            return [errores.join(', '), undefined];
        }

        const { ciudadId, deudorId, tiendaId, usuarioId, estadoId, comentario } = props;
        const fechaOrden = props.fechaOrden ?? new Date();

        return [undefined, new CreatePedidosDto(
            ciudadId, deudorId, tiendaId, usuarioId ?? null, estadoId, comentario, fechaOrden
        )];
    }

    toPlainObject() {
        return {
            ciudadId: this.ciudadId,
            deudorId: this.deudorId,
            tiendaId: this.tiendaId,
            usuarioId: this.usuarioId,
            estadoId: this.estadoId,
            comentario: this.comentario,
            fechaOrden: this.fechaOrden
        };
    }
}
