export class UpdateTipoEstadoDto {
  constructor(
    public id: number,
    public nombre?: string,
    public descripcion?: string,
    public actualizadoEl?: Date
  ) {}

  get values() {
    const returnObj: { [key: string]: any } = {};
    if (this.id) returnObj.id = this.id;
    if (this.nombre) returnObj.nombre = this.nombre;
    if (this.descripcion !== undefined) returnObj.descripcion = this.descripcion;
    if (this.actualizadoEl) returnObj.actualizadoEl = this.actualizadoEl;

    return returnObj;
  }

  static create(props: { [key: string]: any }): [string?, UpdateTipoEstadoDto?] {
    const { id, nombre, descripcion, actualizadoEl } = props;

    let newUpdatedAt = new Date();
    props.actualizadoEl = newUpdatedAt;

    if (!id || isNaN(Number(id))) {
      return ['El ID no es un número válido.'];
    }

    return [
      undefined, 
      new UpdateTipoEstadoDto(id, nombre, descripcion, actualizadoEl)
    ];
  }
}
