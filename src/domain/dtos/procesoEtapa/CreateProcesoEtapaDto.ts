export class CreateProcesoEtapaDto {
    constructor(
        public etapa_id: number,
        public pedido_id: number,
        public usuario_id: number,
        public comentario: string | null,
        public estado: boolean,
        public create_by: number,
        public create_at: Date,
    ) { }

    static create(props: Record<string, any>): [string?, CreateProcesoEtapaDto?] {
        const errores: string[] = [];

        if (!props.etapa_id) errores.push("etapa_id es obligatorio");
        if (!props.pedido_id) errores.push("pedido_id es obligatorio");
        if (!props.usuario_id) errores.push("usuario_id es obligatorio");
        if (!props.create_by) errores.push("create_by es obligatorio");

        if (errores.length) return [errores.join(", "), undefined];

        return [undefined, new CreateProcesoEtapaDto(
            +props.etapa_id,
            +props.pedido_id,
            +props.usuario_id,
            props.comentario ?? null,
            props.estado ?? true,
            +props.create_by,
            new Date()
        )];
    }
}