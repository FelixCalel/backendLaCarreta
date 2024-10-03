


export class Permiso {
    public id: number;
    public nombre: string;
    public descripcion: string;
    public estado: boolean;
    public created_at: Date;
    public updated_at: Date;
    public created_by: number;
    public updated_by: number;

    constructor({
        id,
        nombre,
        descripcion,
        estado,
        created_at,
        updated_at,
        created_by,
        updated_by
    }: Partial<Permiso>) {
        this.id = id!;
        this.nombre = nombre!;
        this.descripcion = descripcion!;
        this.estado = estado!;
        this.created_at = created_at!;
        this.updated_at = updated_at!;
        this.created_by = created_by!;
        this.updated_by = updated_by!;
    }

    public static fromObject(object: { [key: string]: any }): Permiso {
        const {
            id,
            nombre,
            descripcion,
            estado,
            created_at,
            updated_at,
            created_by,
            updated_by
        } = object;

        return new Permiso({
            id,
            nombre,
            descripcion,
            estado,
            created_at,
            updated_at,
            created_by,
            updated_by
        });
    }
}
