export class GetPedidoProduccionByPedidoDto {
  private constructor(
    public id_detallePedido: number,
    public id_asigArea: number,
    public cantidadUnidad: number | null,
    public completo: boolean,
    public state: boolean
  ) {}

  static create(props: { [key: string]: any }): [string?, GetPedidoProduccionByPedidoDto?] {
    if (!props.id_detallePedido || !props.id_asigArea || typeof props.state !== "boolean") {
      return ["Campos obligatorios faltantes en GetPedidoProduccionByPedidoDto", undefined];
    }

    return [undefined, new GetPedidoProduccionByPedidoDto(
      props.id_detallePedido,
      props.id_asigArea,
      props.cantidadUnidad ?? null,
      props.completo ?? false,
      props.state
    )];
  }
}
