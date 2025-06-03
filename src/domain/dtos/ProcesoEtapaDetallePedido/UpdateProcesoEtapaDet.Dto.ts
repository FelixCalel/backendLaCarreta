export class UpdateProcesoEtapaDetDto {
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

    static create(p: Record<string, any>): [string?, UpdateProcesoEtapaDetDto?] {
        if (!p.id || isNaN(+p.id)) return ["id inválido", undefined];

        p.update_at = new Date();
        return [undefined, new UpdateProcesoEtapaDetDto(
            +p.id,
            p.etapa_id ? +p.etapa_id : undefined,
            p.pedido_id ? +p.pedido_id : undefined,
            p.usuario_id ? +p.usuario_id : undefined,
            p.comentario ?? undefined,
            p.estado,
            p.update_by ? +p.update_by : undefined,
            p.update_at
        )];
    }
}
