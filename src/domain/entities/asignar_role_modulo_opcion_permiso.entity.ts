

export class AsignarRoleOpcionPermiso {
    public id: number;
    public role_id: number;
    public modulo_id: number;
    public opcion_id: number;
    public permiso_id:  number;
    public created_at: Date;
    public updated_at: Date;
    public created_by: number;
    public updated_by: number;

    constructor({
        id,
        role_id,
        modulo_id,
        opcion_id,
        permiso_id,
        created_at,
        updated_at,
        created_by,
        updated_by
    }: Partial<AsignarRoleOpcionPermiso>) {
        this.id = id!;
        this.role_id = role_id!;
        this.modulo_id = modulo_id!;
        this.opcion_id = opcion_id!;
        this.permiso_id = permiso_id!;
        this.created_at = created_at!;
        this.updated_at = updated_at!;
        this.created_by = created_by!;
        this.updated_by = updated_by!;
    }

    public static fromObject(object: { [key: string]: any }): AsignarRoleOpcionPermiso {
        const {
            id,
            role_id,
            modulo_id,
            opcion_id,
            permiso_id,
            created_at,
            updated_at,
            created_by,
            updated_by
        } = object;

        return new AsignarRoleOpcionPermiso({
            id,
            role_id,
            modulo_id,
            opcion_id,
            permiso_id,
            created_at,
            updated_at,
            created_by,
            updated_by
        });
    }
}
