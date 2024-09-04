export class UpdateTiendaDto {
  constructor(
    public id: number,
    public nombre?: string,
    public descuento?: number,
    public estaActivo?: boolean,
    public usuarioCreadoPorId?: number,
    public usuarioActualizadoPorId?: number,
    public usuarioEliminadoPorId?: number,
    public deudorId?: number,
    public ciudadId?: number,
    public rutaId?: number,
    public creadoEl?: Date,
    public actualizadoEl?: Date
  ) {}

  get values() {
    const returnObj: { [key: string]: any } = {};
    if (this.id) returnObj.id = this.id;
    if (this.nombre) returnObj.nombre = this.nombre;
    if (this.descuento) returnObj.descuento = this.descuento;
    if (this.estaActivo !== undefined) returnObj.estaActivo = this.estaActivo;
    if (this.usuarioCreadoPorId) returnObj.usuarioCreadoPorId = this.usuarioCreadoPorId;
    if (this.usuarioActualizadoPorId) returnObj.usuarioActualizadoPorId = this.usuarioActualizadoPorId;
    if (this.usuarioEliminadoPorId) returnObj.usuarioEliminadoPorId = this.usuarioEliminadoPorId;
    if (this.deudorId) returnObj.deudorId = this.deudorId;
    if (this.ciudadId) returnObj.ciudadId = this.ciudadId;
    if (this.rutaId) returnObj.rutaId = this.rutaId;
    if (this.creadoEl) returnObj.creadoEl = this.creadoEl;
    if (this.actualizadoEl) returnObj.actualizadoEl = this.actualizadoEl;

    return returnObj;
  }

  static create(props: { [key: string]: any }): [string?, UpdateTiendaDto?] {
    const { 
      id, 
      nombre, 
      descuento, 
      estaActivo, 
      usuarioCreadoPorId, 
      usuarioActualizadoPorId, 
      usuarioEliminadoPorId, 
      deudorId, 
      ciudadId, 
      rutaId, 
      creadoEl, 
      actualizadoEl 
    } = props;

    let newUpdatedAt = new Date();
    props.actualizadoEl = newUpdatedAt;

    if (!id || isNaN(Number(id))) {
      return ['id no es un número válido.'];
    }

    return [undefined, new UpdateTiendaDto(
      id, 
      nombre, 
      descuento, 
      estaActivo, 
      usuarioCreadoPorId, 
      usuarioActualizadoPorId, 
      usuarioEliminadoPorId, 
      deudorId, 
      ciudadId, 
      rutaId, 
      creadoEl, 
      actualizadoEl
    )];
  }
}
