export class ProdMPSolicitada {
    id: number;
    id_pedidoProd: number;
    calibre: string;
    cantidad: number;
    create_at: Date;
    update_at?: Date;
    create_by: number;
    update_by?: number;
    state: boolean;

    constructor({
        id,
        id_pedidoProd,
        calibre,
        cantidad,
        create_at = new Date(),
        update_at,
        create_by,
        update_by,
        state = true,
    }: Partial<ProdMPSolicitada>) {
        if (id === undefined) throw new Error("El campo 'id' es obligatorio");
        if (id_pedidoProd === undefined) throw new Error("El campo 'id_pedidoProd' es obligatorio");
        if (calibre === undefined || calibre.trim() === "") throw new Error("El campo 'calibre' es obligatorio");
        if (cantidad === undefined) throw new Error("El campo 'cantidad' es obligatorio");
        if (create_by === undefined) throw new Error("El campo 'create_by' es obligatorio");

        this.id = id;
        this.id_pedidoProd = id_pedidoProd;
        this.calibre = calibre;
        this.cantidad = cantidad;
        this.create_at = create_at;
        this.update_at = update_at;
        this.create_by = create_by;
        this.update_by = update_by;
        this.state = state;
    }

    static fromJson(json: Partial<ProdMPSolicitada>): ProdMPSolicitada {
        return new ProdMPSolicitada(json);
    }

    static fromObject(obj: Record<string, any>): ProdMPSolicitada {
        return new ProdMPSolicitada({
            id: obj.id,
            id_pedidoProd: obj.id_pedidoProd,
            calibre: obj.calibre,
            cantidad: obj.cantidad,
            create_at: obj.create_at,
            update_at: obj.update_at,
            create_by: obj.create_by,
            update_by: obj.update_by,
            state: obj.state,
        });
    }

    toPlainObject() {
        return {
            id: this.id,
            id_pedidoProd: this.id_pedidoProd,
            calibre: this.calibre,
            cantidad: this.cantidad,
            create_at: this.create_at,
            update_at: this.update_at,
            create_by: this.create_by,
            update_by: this.update_by,
            state: this.state,
        };
    }
}
