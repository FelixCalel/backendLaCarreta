export class AsignacionArea{
    id: number;
    id_area: number;
    id_grupo: number;
    id_categoria: number;
    comentario?: string;
    create_at: Date;
    update_at: Date;
    create_by: number;
    update_by?: number;
    state: boolean;

    constructor({
        id,
        id_area,
        id_grupo,
        id_categoria,
        comentario,
        create_at = new Date(),
        update_at = new Date(),
        create_by,
        update_by,
        state = true
    }: Partial<AsignacionArea>) {
        if (id === undefined) throw new Error("El campo 'id' es obligatorio.");
        if (id_area === undefined) throw new Error("El campo 'id_area' es obligatorio.");
        if (id_grupo === undefined) throw new Error("El campo 'id_grupo' es obligatorio.");
        if (id_categoria === undefined) throw new Error("El campo 'id_categoria' es obligatorio.");
        if (create_by === undefined) throw new Error("El campo 'create_by' es obligatorio.");

        this.id = id;
        this.id_area = id_area;
        this.id_grupo = id_grupo;
        this.id_categoria = id_categoria;
        this.comentario = comentario;
        this.create_at = create_at;
        this.update_at = update_at;
        this.create_by = create_by;
        this.update_by = update_by;
        this.state = state;
    }

    static fromJson(json: Partial<AsignacionArea>): AsignacionArea {
        return new AsignacionArea(json);
    }

    static fromObject(object: { [key: string]: any }): AsignacionArea {
        return new AsignacionArea({
            id: object.id,
            id_area: object.id_area,
            id_grupo: object.id_grupo,
            id_categoria: object.id_categoria,
            comentario: object.comentario,
            create_at: object.create_at,
            update_at: object.update_at,
            create_by: object.create_by,
            update_by: object.update_by,
            state: object.state
        });
    }
}