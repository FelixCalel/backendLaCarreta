// Usuario.ts
export class Usuario {
    id: number;
    username: string;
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
    created_by?: number;
    update_by?: number;
  
    constructor({ id, username, nit, nombre_empresa, correo_electronico, nombres, apellidos, telefono, celular, estado, created_at, update_at, created_by, update_by }: Partial<Usuario>) {
      this.id = id!;
      this.username = username!;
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
      this.created_by = created_by;
      this.update_by = update_by;
    }
  
    static fromJson(json: Partial<Usuario>): Usuario {
      return new Usuario(json);
    }

    
  }
  