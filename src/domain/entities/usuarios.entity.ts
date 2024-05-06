// Usuario.ts
export class Usuario {
    id: number;
    username: string;
    password: string;
    nit: string;
    nombre_empresa: string;
    correo_electronico: string;
    nombres: string;
    apellidos: string;
    telefono: string;
    celular: string;
    estado: boolean;
    created_at: Date;
    update_at: Date;
    createdById?: number;
    updatedById?: number;
    correo_validado?: boolean;
    roleId? : number; // Asignar rol al usuario
    parentId? : number; // Asignar parentId al usuario
  
    constructor({ id, username,password, nit, nombre_empresa, correo_electronico, nombres, apellidos, telefono, celular, estado, created_at, update_at, createdById, updatedById, correo_validado,roleId,parentId }: Partial<Usuario>) {
      this.id = id!;
      this.username = username!;
      this.password = password!;
      this.nit = nit!;
      this.nombre_empresa = nombre_empresa!;
      this.correo_electronico = correo_electronico!;
      this.nombres = nombres!;
      this.apellidos = apellidos!;
      this.telefono = telefono!;
      this.celular = celular!;
      this.estado = estado!;
      this.created_at = created_at!;
      this.update_at = update_at!;
      this.createdById = createdById;
      this.updatedById = updatedById;
      this.correo_validado = correo_validado!;
      this.roleId = roleId!;
      this.parentId = parentId!;
    }
  
    static fromJson(json: Partial<Usuario>): Usuario {
      return new Usuario(json);
    }

    public static fromObject( object: {[ key: string] : any}){
      const {
         id,
        username,
        password,
         nit,
         nombre_empresa,
         correo_electronico,
        nombres,
         apellidos,
        telefono,
         celular,
        estado,
         created_at,
        update_at,
         createdById,
         updatedById,
         correo_validado,
         roleId,
         parentId

      } = object

      return new Usuario( {
        id,
        username,
        password,
         nit,
         nombre_empresa,
         correo_electronico,
        nombres,
         apellidos,
        telefono,
         celular,
        estado,
         created_at,
        update_at,
         createdById,
         updatedById,
         correo_validado,
         roleId,
         parentId
      });
  }
  }
  