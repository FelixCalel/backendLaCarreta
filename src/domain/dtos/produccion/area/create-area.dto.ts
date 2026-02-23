export class CreateAreaDto {
  private constructor(
    public nombre: string,
    public encargado: number,
    public opcion: number,
    public create_at: Date,
    public update_at: Date,
    public create_by: number,
    public state: boolean,
    public update_by?: number,
  ) { }

  static create(props: { [key: string]: any }): [string?, CreateAreaDto?] {
    const errores: string[] = [];

    if (!props.nombre || typeof props.nombre !== 'string') {
      errores.push("El campo 'nombre' es obligatorio y debe ser texto.");
    }

    if (!props.encargado || isNaN(Number(props.encargado))) {
      errores.push("El campo 'encargado' es obligatorio y debe ser numérico.");
    }

    if (!props.opcion || isNaN(Number(props.opcion))) {
      errores.push("El campo 'opcion' es obligatorio y debe ser numérico.");
    }

    if (!props.create_by || isNaN(Number(props.create_by))) {
      errores.push("El campo 'create_by' es obligatorio y debe ser numérico.");
    }

    if (typeof props.state !== "boolean") {
      errores.push("El campo 'state' es obligatorio y debe ser booleano.");
    }

    if (errores.length > 0) return [errores.join(", "), undefined];

    const {
      nombre,
      encargado,
      opcion,
      create_by,
      state,
      update_by,
    } = props;
    const now = new Date();

    return [
      undefined,
      new CreateAreaDto(
        nombre,
        encargado,
        opcion,
        now,
        now,
        create_by,
        state,
        update_by
      )
    ];
  }
}
