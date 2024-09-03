export class Ciudad {
  id: number;
  paisId: number;
  nombre: string;
  estaActivo: boolean;
  creadoEl: Date;
  actualizadoEl: Date;


  constructor({ id, nombre, paisId, estaActivo, creadoEl, actualizadoEl }: Partial<Ciudad>) {
      if (
          id === undefined || nombre === undefined || paisId === undefined || estaActivo === undefined || creadoEl === undefined 
          || actualizadoEl === undefined
      ) {
          throw new Error("Faltan algunos campos requeridos");
      }

      this.id = id;
      this.paisId = paisId;
      this.nombre = nombre;
      this.estaActivo = estaActivo;
      this.creadoEl = creadoEl;
      this.actualizadoEl = actualizadoEl;
  }
  
  static fromJson(json: Partial<Ciudad>): Ciudad {
      return new Ciudad(json);
  }

  public static fromObject(object: { [key: string]: any }): Ciudad {
      const { id, nombre, paisId, estaActivo, creadoEl, actualizadoEl } = object;
      return new Ciudad({ id, nombre, paisId, estaActivo, creadoEl, actualizadoEl });
  }
}
