export class UpdateProcesoEtapaDto {
    constructor(
        public id: number,
        public etapa_id?: number,
        public pedido_id?: number,
        public usuario_id?: number,
        public comentario?: string | null,
        public estado?: boolean,
        public update_by?: number,
        public update_at?: Date,
    ) { }

    static create(props: Record<string, any>): [string?, UpdateProcesoEtapaDto?] {
        if (!props.id || isNaN(+props.id)) return ["id inválido", undefined];

        props.update_at = new Date();
        return [undefined, new UpdateProcesoEtapaDto(
            +props.id,
            props.etapa_id ? +props.etapa_id : undefined,
            props.pedido_id ? +props.pedido_id : undefined,
            props.usuario_id ? +props.usuario_id : undefined,
            props.comentario ?? undefined,
            props.estado,
            props.update_by ? +props.update_by : undefined,
            props.update_at
        )];
    }
}