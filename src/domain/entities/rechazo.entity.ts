export class Rechazo {
    constructor(
        public id: number,
        public fechaRechazo: Date,
        public cantidadRechazada: number,
        public comentario: string | null,
        public usuarioId: number,
        public trazabilidad: string | null,
        public almacenId?: number,
        public motivoId?: number | null,
        public usuario?: any,
    ) { }

    static fromObject(obj: any): Rechazo {
        const { usuario, ...rest } = obj;
        return new Rechazo(
            rest.id,
            new Date(rest.fechaRechazo),
            Number(rest.cantidadRechazada),
            rest.comentario,
            Number(rest.usuarioId),
            rest.trazabilidad,
            rest.almacenId ? Number(rest.almacenId) : undefined,
            rest.motivoId ? Number(rest.motivoId) : rest.motivo ? Number(rest.motivo) : null,
            usuario,
        );
    }
}