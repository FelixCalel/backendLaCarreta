export class UpdateRutaDto {
  constructor(
    public id: number,
    public nombre?: string,
    public paisId?: number,
    public estaActivo?: boolean,
    public usuarioId?: number,
    public creadoEl?: Date,
    public actualizadoEl?: Date
  ) {}

  get values() {
    const returnObj: { [key: string]: any } = {};
    if (this.id) returnObj.id = this.id;
    if (this.nombre) returnObj.nombre = this.nombre;
    if (this.estaActivo !== undefined) returnObj.estaActivo = this.estaActivo;
    if (this.paisId !== undefined) returnObj.paisId = this.paisId;
    if (this.usuarioId) returnObj.usuarioId = this.usuarioId;
    if (this.creadoEl) returnObj.creadoEl = this.creadoEl;
    if (this.actualizadoEl) returnObj.actualizadoEl = this.actualizadoEl;

    return returnObj;
  }

  static create(props: { [key: string]: any }): [string?, UpdateRutaDto?] {
    const { 
      id, 
      nombre, 
      paisId,
      estaActivo, 
      usuarioId, 
      creadoEl, 
      actualizadoEl 
    } = props;

    let newUpdatedAt = new Date();
    props.actualizadoEl = newUpdatedAt;

    if (!id || isNaN(Number(id))) {
      return ['El ID no es un número válido.'];
    }

    return [undefined, new UpdateRutaDto(
      id, 
      nombre, 
      paisId,
      estaActivo, 
      usuarioId, 
      creadoEl, 
      actualizadoEl
    )];
  }
}
