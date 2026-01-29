export class UpdatePedidosDto {

    constructor(
        public id: number,
        public ciudadId?: number,
        public deudorId?: number,
        public tiendaId?: number,
        public usuarioId?: number | null,
        public estadoId?: number,
        public comentario?: string,
        public comentarioDisplay?: string | null,
        public creadoEl?: Date,
        public fechaOrden?: Date | string,
        public fechaOrdenDisplay?: Date | null,
        public actualizadoEl?: Date,
        public isActive?: boolean,
        public updatedBy?: number,
    ) { }

    get values() {
        const returnObj: { [key: string]: any } = {}
        if (this.id) returnObj.id = this.id;
        if (this.ciudadId) returnObj.ciudadId = this.ciudadId;
        if (this.deudorId) returnObj.deudorId = this.deudorId;
        if (this.tiendaId) returnObj.tiendaId = this.tiendaId;
        if (this.usuarioId !== undefined) returnObj.usuarioId = this.usuarioId;
        if (this.estadoId) returnObj.estadoId = this.estadoId;
        if (this.comentario) returnObj.comentario = this.comentario;
        if (this.comentarioDisplay) returnObj.comentarioDisplay = this.comentarioDisplay;
        if (this.creadoEl) returnObj.creadoEl = this.creadoEl;
        if (this.fechaOrden) returnObj.fechaOrden = this.fechaOrden;
        if (this.fechaOrdenDisplay) returnObj.fechaOrdenDisplay = this.fechaOrdenDisplay;
        if (this.actualizadoEl) returnObj.actualizadoEl = this.actualizadoEl;
        if (this.isActive) returnObj.isActive = this.isActive;
        if (this.updatedBy) returnObj.updatedBy = this.updatedBy;

        return returnObj;
    }

    static create(props: { [key: string]: any }): [string?, UpdatePedidosDto?] {
        const {
            id,
            ciudadId,
            deudorId,
            tiendaId,
            usuarioId,
            estadoId,
            comentario,
            comentarioDisplay,
            creadoEl,
            fechaOrden,
            fechaOrdenDisplay,
            actualizadoEl,
            isActive,
            updatedBy
        } = props

        let newUpdatedAt = new Date();
        props.actualizadoEl = newUpdatedAt;

        console.log(props);
        if (!id || isNaN(Number(id))) {
            return ['id no es un número válido.']
        }

        return [undefined, new UpdatePedidosDto(
            id,
            ciudadId,
            deudorId,
            tiendaId,
            usuarioId,
            estadoId,
            comentario,
            comentarioDisplay,
            creadoEl,
            fechaOrden,
            fechaOrdenDisplay,
            actualizadoEl,
            isActive,
            updatedBy)];
    }
}
