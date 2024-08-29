export class Ciudad {
    id: number;
    nombre: string;
    estadoId: number;
    estaActivo: boolean;
    creadoEl: Date;
    actualizadoEl: Date;
  
    constructor({ id, nombre, estadoId, estaActivo, creadoEl, actualizadoEl }: Partial<Ciudad>) {
      if (id === undefined || nombre === undefined || estadoId === undefined || estaActivo === undefined || creadoEl === undefined || actualizadoEl === undefined) {
        throw new Error("Faltan algunos campos requeridos");
      }
  
      this.id = id;
      this.nombre = nombre;
      this.estadoId = estadoId;
      this.estaActivo = estaActivo;
      this.creadoEl = creadoEl;
      this.actualizadoEl = actualizadoEl;
    }
    
    static fromJson(json: Partial<Ciudad>): Ciudad {
      return new Ciudad(json);
    }
  
    public static fromObject(object: { [key: string]: any }): Ciudad {
      const { id, nombre, estadoId, estaActivo, creadoEl, actualizadoEl } = object;
      return new Ciudad({ id, nombre, estadoId, estaActivo, creadoEl, actualizadoEl });
    }
  }
  