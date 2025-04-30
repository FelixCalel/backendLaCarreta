export class AsignarAreaMesa {
    id: number;
    id_area: number;
    id_mesa: number;
    comentario?: string;  
    create_at: Date;
    update_at: Date;
    create_by: number;
    update_by?: number;
    state: boolean;

    constructor({
        id,
        id_area,
        id_mesa,
        create_at = new Date(),
        update_at = new Date(),
        create_by,
        update_by,
        state = true,
        comentario,
    }: Partial<AsignarAreaMesa>) {
        if (id === undefined) throw new Error("El campo 'id' es obligatorio.");
        if (id_area === undefined) throw new Error("El campo 'id_area' es obligatorio.");
        if (id_mesa === undefined) throw new Error("El campo 'id_mesa' es obligatorio.");
        if (create_by === undefined) throw new Error("El campo 'create_by' es obligatorio.");

        this.id = id;
        this.id_area = id_area;
        this.id_mesa = id_mesa;
        this.comentario = comentario;
        this.create_at = create_at;
        this.update_at = update_at;
        this.create_by = create_by;
        this.update_by = update_by;
        this.state = state;
    } 

    static fromJson(json: Partial<AsignarAreaMesa>): AsignarAreaMesa {
        return new AsignarAreaMesa(json);
    }

    static fromObject(object: { [key: string]: any }): AsignarAreaMesa {
        return new AsignarAreaMesa({
            id: object.id,
            id_area: object.id_area,
            id_mesa: object.id_mesa,
            comentario: object.comentario,
            create_at: object.create_at,
            update_at: object.update_at,
            create_by: object.create_by,
            update_by: object.update_by,
            state: object.state
        });
    }

    ToPlainObject(){
        return{
            id: this.id,
            id_area: this.id_area,
            id_mesa: this.id_mesa,
            comentario: this.comentario,
            create_at: this.create_at,
            update_at: this.update_at,
            create_by: this.create_by,
            update_by: this.update_by,
            state: this.state
        }
    }

}