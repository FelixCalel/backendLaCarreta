export class CreatePedidosDto {
    constructor(
        public ciudadId: number,
        public deudorId: number,
        public tiendaId: number,
        public usuarioId: number | null,
        public estadoId: number,
        public comentario: string,
        public comentarioDisplay: string | null,
        public fechaOrden: Date,
        public fechaOrdenDisplay?: Date | null,
        public createdBy?: number,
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

        if (errores.length > 0) {
            return [errores.join(', '), undefined];
        }

        const { ciudadId, deudorId, tiendaId, usuarioId, estadoId, comentario, comentarioDisplay, createdBy } = props;
        const fechaOrden = props.fechaOrden ?? new Date();
        const fechaOrdenDisplay = props.fechaOrdenDisplay ?? new Date();


        return [undefined, new CreatePedidosDto(
            ciudadId, deudorId, tiendaId, usuarioId ?? null, estadoId, comentario, comentarioDisplay,
            fechaOrden, fechaOrdenDisplay, createdBy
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
            comentarioDisplay: this.comentarioDisplay,
            fechaOrden: this.fechaOrden,
            fechaOrdenDisplay: this.fechaOrdenDisplay,
            createdBy: this.createdBy,
        };
    }
}
