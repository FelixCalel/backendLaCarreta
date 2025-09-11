export class CreateRechazoDto {
    constructor(
        public fechaRechazo: Date,
        public cantidadRechazada: number,
        public comentario: string | null,
        public usuarioId: number,
        public trazabilidad: string | null,
    ) { }

    static create(props: { [k: string]: any }): [string?, CreateRechazoDto?] {
        const {
            fechaRechazo,
            cantidadRechazada,
            comentario,
            usuarioId,
            trazabilidad,
        } = props;

        const errors: string[] = [];
        if (!fechaRechazo) errors.push('fechaRechazo es requerida');
        if (cantidadRechazada === undefined) errors.push('cantidadRechazada es requerida');
        if (usuarioId === undefined) errors.push('usuarioId es requerido');
        
        if (errors.length) return [errors.join(', ')];
        
        return [
            undefined,
            new CreateRechazoDto(
                new Date(fechaRechazo),
                Number(cantidadRechazada),
                comentario,
                Number(usuarioId),
                trazabilidad,
            ),
        ];
    }

    toPlainObject() {
        return {
            fechaRechazo: this.fechaRechazo,
            cantidadRechazada: this.cantidadRechazada,
            comentario: this.comentario,
            usuarioId: this.usuarioId,
            trazabilidad: this.trazabilidad,
        };
    }
}