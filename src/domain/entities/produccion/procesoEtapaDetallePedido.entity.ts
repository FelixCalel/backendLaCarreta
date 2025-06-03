export class ProcesoEtapaDetallePedido {
    id: number;
    etapa_id: number;
    pedido_id: number;
    usuario_id: number;
    comentario?: string | null;
    estado: boolean;
    create_by: number;
    update_by?: number;
    create_at: Date;
    update_at?: Date;

    constructor({
        id,
        etapa_id,
        pedido_id,
        usuario_id,
        comentario = null,
        estado = true,
        create_by,
        update_by,
        create_at = new Date(),
        update_at,
    }: Partial<ProcesoEtapaDetallePedido>) {
        if (id === undefined) throw new Error("El campo 'id' es obligatorio");
        if (etapa_id === undefined) throw new Error("El campo 'etaps_id' es obligatorio");
        if (pedido_id === undefined) throw new Error("El campo 'pedido_id' es obligatorio");
        if (usuario_id === undefined) throw new Error("El campo 'usuario_id' es obligatorio");
        if (create_by === undefined) throw new Error("El campo 'create_by' es obligatorio");

        this.id = id;
        this.etapa_id = etapa_id;
        this.pedido_id = pedido_id;
        this.usuario_id = usuario_id;
        this.comentario = comentario;
        this.estado = estado;
        this.create_by = create_by;
        this.update_by = update_by;
        this.create_at = create_at;
        this.update_at = update_at;
    }

    static fromJson(json: Partial<ProcesoEtapaDetallePedido>): ProcesoEtapaDetallePedido {
        return new ProcesoEtapaDetallePedido(json);
    }

    static fromObject(obj: Record<string, any>): ProcesoEtapaDetallePedido {
        return new ProcesoEtapaDetallePedido({
            id: obj.id,
            etapa_id: obj.etaps_id,
            pedido_id: obj.pedido_id,
            usuario_id: obj.usuario_id,
            comentario: obj.comentario,
            estado: obj.estado,
            create_by: obj.create_by,
            update_by: obj.update_by,
            create_at: obj.create_at,
            update_at: obj.update_at,
        });
    }

    toPlainObject() {
        return {
            id: this.id,
            etapa_id: this.etapa_id,
            pedido_id: this.pedido_id,
            usuario_id: this.usuario_id,
            comentario: this.comentario,
            estado: this.estado,
            create_by: this.create_by,
            update_by: this.update_by,
            create_at: this.create_at,
            update_at: this.update_at,
        };
    }
}
