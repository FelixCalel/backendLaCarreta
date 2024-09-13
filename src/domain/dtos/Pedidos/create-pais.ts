export class CreatePedidosDto {
    constructor(
        public ciudadId: number,
        public deudorId: number,
        public tiendaId: number,
        public usuarioId?: number | null,  // Opcional
        public estadoId?: number,
        public creadoEl?: Date,
        public fechaOrden?: Date,
        public actualizadoEl?: Date
    ) {}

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
        if (!props.estadoId) {
            errores.push('El estado del pedido es obligatorio.');
        }

        if (errores.length > 0) {
            return [errores.join(', '), undefined];
        }

        const { ciudadId, deudorId, tiendaId, usuarioId, estadoId } = props;
        const creadoEl = new Date();
        const fechaOrden = new Date();
        const actualizadoEl = new Date();

        return [undefined, new CreatePedidosDto(
            ciudadId, deudorId, tiendaId, usuarioId ?? null, estadoId, creadoEl, fechaOrden, actualizadoEl
        )];
    }

    toPlainObject() {
        return {
            ciudadId: this.ciudadId,
            deudorId: this.deudorId,
            tiendaId: this.tiendaId,
            usuarioId: this.usuarioId,
            estadoId: this.estadoId,
            creadoEl: this.creadoEl,
            fechaOrden: this.fechaOrden,
            actualizadoEl: this.actualizadoEl
        };
    }
}
