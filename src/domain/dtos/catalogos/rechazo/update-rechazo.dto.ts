export class UpdateRechazoDto {
    constructor(
        public id: number,
        public fechaRechazo?: Date,
        public cantidadRechazada?: number,
        public comentario?: string,
        public usuarioId?: number,
        public trazabilidad?: string,
        public almacenId?: number,
        public motivoId?: number,
    ) { }

    static create(props: { [k: string]: any }): [string?, UpdateRechazoDto?] {
        const {
            id,
            fechaRechazo,
            cantidadRechazada,
            comentario,
            usuarioId,
            trazabilidad,
            almacenId,
            motivoId,
        } = props;

        if (id === undefined || isNaN(Number(id))) return ['id inválido'];

        return [
            undefined,
            new UpdateRechazoDto(
                Number(id),
                fechaRechazo ? new Date(fechaRechazo) : undefined,
                cantidadRechazada !== undefined ? Number(cantidadRechazada) : undefined,
                comentario,
                usuarioId !== undefined ? Number(usuarioId) : undefined,
                trazabilidad,
                almacenId !== undefined ? Number(almacenId) : undefined,
                motivoId !== undefined ? Number(motivoId) : undefined,
            ),
        ];
    }

    get values() {
        const v: any = {};
        if (this.fechaRechazo !== undefined) v.fechaRechazo = this.fechaRechazo;
        if (this.cantidadRechazada !== undefined) v.cantidadRechazada = this.cantidadRechazada;
        if (this.comentario !== undefined) v.comentario = this.comentario;
        if (this.usuarioId !== undefined) v.usuarioId = this.usuarioId;
        if (this.trazabilidad !== undefined) v.trazabilidad = this.trazabilidad;
        if (this.almacenId !== undefined) v.almacenId = this.almacenId;
        if (this.motivoId !== undefined) v.motivoId = this.motivoId;
        return v;
    }
}