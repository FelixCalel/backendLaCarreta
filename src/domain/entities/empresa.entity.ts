export class Empresa {
  id: number;
  nombre: string;
  alias: string;
  baseDatos: string;
  ipBaseDatos: string;
  serie: string;
  estaActivo: boolean;
  creadoEl: Date;
  actualizadoEl: Date;
  paisId: number;
  ultimaSincronizacionRecetas?: Date | null;

  constructor({
    id,
    nombre,
    alias,
    baseDatos,
    ipBaseDatos,
    serie,
    estaActivo,
    creadoEl,
    actualizadoEl,
    paisId,
    ultimaSincronizacionRecetas,
  }: Partial<Empresa>) {
    if (
      id === undefined ||
      nombre === undefined ||
      alias === undefined ||
      baseDatos === undefined ||
      ipBaseDatos === undefined ||
      serie === undefined ||
      estaActivo === undefined ||
      creadoEl === undefined ||
      actualizadoEl === undefined ||
      paisId === undefined
    ) {
      throw new Error("Faltan algunos campos requeridos");
    }

    this.id = id;
    this.nombre = nombre;
    this.alias = alias;
    this.baseDatos = baseDatos;
    this.ipBaseDatos = ipBaseDatos;
    this.serie = serie;
    this.estaActivo = estaActivo;
    this.creadoEl = creadoEl;
    this.actualizadoEl = actualizadoEl;
    this.paisId = paisId;
    this.ultimaSincronizacionRecetas = ultimaSincronizacionRecetas;
  }

  static fromJson(json: Partial<Empresa>): Empresa {
    return new Empresa(json);
  }

  public static fromObject(object: { [key: string]: any }): Empresa {
    const {
      id,
      nombre,
      alias,
      nit,
      baseDatos,
      ipBaseDatos,
      estaActivo,
      serie,
      creadoEl,
      actualizadoEl,
      paisId,
      ultimaSincronizacionRecetas,
    } = object;
    return new Empresa({
      id,
      nombre,
      alias,
      baseDatos,
      ipBaseDatos,
      serie,
      estaActivo,
      creadoEl,
      actualizadoEl,
      paisId,
      ultimaSincronizacionRecetas,
    });
  }
}
