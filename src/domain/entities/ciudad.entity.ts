export class Ciudad {
    id: number;
    paisId: number;
    nombre: string;
    estaActivo: boolean;
    creadoEl: Date;
    actualizadoEl: Date;
    direcciones: string;
  
    constructor({ id, nombre, paisId: paisId, estaActivo, creadoEl, actualizadoEl, direcciones }: Partial<Ciudad>) {
      if (
        id === undefined || nombre === undefined || paisId === undefined || estaActivo === undefined || creadoEl === undefined 
        || actualizadoEl === undefined || direcciones === undefined
      ) {
        throw new Error("Faltan algunos campos requeridos");
      }
  
      this.id = id;
      this.paisId = paisId;
      this.nombre = nombre;
      this.paisId = paisId;
      this.estaActivo = estaActivo;
      this.creadoEl = creadoEl;
      this.actualizadoEl = actualizadoEl;
      this.direcciones = direcciones;
    }
    
    static fromJson(json: Partial<Ciudad>): Ciudad {
      return new Ciudad(json);
    }
  
    public static fromObject(object: { [key: string]: any }): Ciudad {
      const { id, nombre, paisId, estaActivo, creadoEl, actualizadoEl, direcciones } = object;
      return new Ciudad({ id, nombre, paisId, estaActivo, creadoEl, actualizadoEl, direcciones });
    }
  }
  