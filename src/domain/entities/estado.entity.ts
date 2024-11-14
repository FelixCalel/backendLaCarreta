export class Estado {
    id: number;
    nombre: string;
    estaActivo: boolean;
    creadoEl: Date;
    actualizadoEl: Date;
    
    constructor({ id, nombre, estaActivo, creadoEl, actualizadoEl }: Partial<Estado>) {
      if (id === undefined || nombre === undefined || estaActivo === undefined || creadoEl === undefined || actualizadoEl === undefined) {
        throw new Error("Faltan algunos campos requeridos");
      }
  
      this.id = id;
      this.nombre = nombre;
      this.estaActivo = estaActivo;
      this.creadoEl = creadoEl;
      this.actualizadoEl = actualizadoEl;
    }
    
    static fromJson(json: Partial<Estado>): Estado {
      return new Estado(json);
    }
    
    public static fromObject(object: { [key: string]: any }): Estado {
      const { id, nombre, estaActivo, creadoEl, actualizadoEl } = object;
      return new Estado({ id, nombre, estaActivo, creadoEl, actualizadoEl });
    }
  }
  