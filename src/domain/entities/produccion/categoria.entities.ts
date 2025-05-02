export class Categoria{
    id: number;
    name: string;
    create_at: Date;
    update_at: Date;
    create_by: number;
    update_by?: number;
    state: boolean;

    constructor({
        id,
        name,
        create_at = new Date(),
        update_at = new Date(),
        create_by,
        update_by,
        state = true
    }: Partial<Categoria>) {
        if (id === undefined) throw new Error("El campo 'id' es obligatorio.");
        if (name === undefined) throw new Error("El campo 'name' es obligatorio.");
        if (create_by === undefined) throw new Error("El campo 'create_by' es obligatorio.");

        this.id = id;
        this.name = name;
        this.create_at = create_at;
        this.update_at = update_at;
        this.create_by = create_by;
        this.update_by = update_by;
        this.state = state;
    }

    static fromJson(json: Partial<Categoria>): Categoria {
        return new Categoria(json);
    }

    static fromObject(object: { [key: string]: any }): Categoria {
        return new Categoria({
            id: object.id,
            name: object.name,
            create_at: object.create_at,
            update_at: object.update_at,
            create_by: object.create_by,
            update_by: object.update_by,
            state: object.state
        });
    }
}