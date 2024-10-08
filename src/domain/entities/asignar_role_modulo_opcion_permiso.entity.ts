import { modulo, opcion, permiso, Role } from "@prisma/client";
 
 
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
    public role: Role[];
    public modulo: modulo[];
    public opcion: opcion[];
    public permiso: permiso[];
 
 
    constructor({
        id,
        role_id,
        modulo_id,
        opcion_id,
        permiso_id,
        created_at,
        updated_at,
        created_by,
        updated_by,
        role,
        modulo,
        opcion,
        permiso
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
        this.role= role!;
        this.modulo=modulo!;
        this.opcion=opcion!;
        this.permiso= permiso!;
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
            updated_by,
            role,
            modulo,
            opcion,
            permiso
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
            updated_by,
            role,
            modulo,
            opcion,
            permiso
        });
    }
}