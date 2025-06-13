export class GetAllMPSolicitadaDto {
  private constructor(
    public id: number,
    public id_pedidoProd: number,
    public calibre: string,
    public cantidad: number,
    public create_by: number,
    public update_by: number | null,
    public state: boolean
  ) {}

  static create(props: { [key: string]: any }): [string?, GetAllMPSolicitadaDto?] {
    if (!props.id || !props.id_pedidoProd  || typeof props.state !== "boolean" || !props.create_by) {
      return ["Faltan campos obligatorios en el DTO", undefined];
    }

    return [undefined, new GetAllMPSolicitadaDto(
      props.id,
      props.id_pedidoProd,
      props.calibre,
      props.cantidad,
      props.create_by,
      props.update_by ?? null,
      props.state
    )];
  }
}
