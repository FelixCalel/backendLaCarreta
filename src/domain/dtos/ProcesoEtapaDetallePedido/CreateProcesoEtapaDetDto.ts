export class CreateProcesoEtapaDetDto {
    constructor(
        public etapa_id: number,
        public pedido_id: number,
        public usuario_id: number,
        public comentario: string | null,
        public estado: boolean,
        public create_by: number,
        public create_at: Date,
    ) { }

    static create(p: Record<string, any>): [string?, CreateProcesoEtapaDetDto?] {
        const err: string[] = [];
        if (!p.etapa_id) err.push("etapa_id es obligatorio");
        if (!p.pedido_id) err.push("pedido_id es obligatorio");
        if (!p.usuario_id) err.push("usuario_id es obligatorio");
        if (!p.create_by) err.push("create_by es obligatorio");
        if (err.length) return [err.join(", "), undefined];

        return [undefined, new CreateProcesoEtapaDetDto(
            +p.etapa_id,
            +p.pedido_id,
            +p.usuario_id,
            p.comentario ?? null,
            p.estado ?? true,
            +p.create_by,
            new Date()
        )];
    }
}