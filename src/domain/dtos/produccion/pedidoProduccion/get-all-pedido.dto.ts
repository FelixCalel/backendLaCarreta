export class GetAllPedidoProduccionDto {
  private constructor(
    public id: number,
    public id_asigArea: number,
    public cantidadUnidad: number | null,
    public id_unidadMedida: number,
    public NoBatch: number | null,
    public completo: boolean,
    public despacho: number | null,
    public faltante: number | null,
    public cantidad: number | null,
    public trazabilidad_Prod: string | null,
    public trazabilidad_Dig: string | null,
    public mp1ra: number | null,
    public mp2da: number | null,
    public mp3ra: number | null,
    public mpUtilizada: number | null,
    public mpSobrante: number | null,
    public rechazo: number | null,
    public basura: number | null,
    public detergente: number | null,
    public Desinfectante: number | null,
    public conservante: number | null,
    public Antioxidante: number | null,
    public create_by: number,
    public update_by: number | null,
    public state: boolean,
    public id_detallePedido: number,
    public ptmq: boolean = false,
  ) { }

  static create(props: { [key: string]: any }): [string?, GetAllPedidoProduccionDto?] {
    if (!props.id || !props.id_asigArea || !props.id_unidadMedida || !props.id_detallePedido || typeof props.state !== "boolean" || !props.create_by) {
      return ["Faltan campos obligatorios en el DTO", undefined];
    }

    return [undefined, new GetAllPedidoProduccionDto(
      props.id,
      props.id_asigArea,
      props.cantidadUnidad ?? null,
      props.id_unidadMedida,
      props.NoBatch ?? null,
      props.completo ?? false,
      props.despacho ?? null,
      props.faltante ?? null,
      props.cantidad ?? null,
      props.trazabilidad_Prod ?? null,
      props.trazabilidad_Dig ?? null,
      props.mp1ra ?? null,
      props.mp2da ?? null,
      props.mp3ra ?? null,
      props.mpUtilizada ?? null,
      props.mpSobrante ?? null,
      props.rechazo ?? null,
      props.basura ?? null,
      props.detergente ?? null,
      props.Desinfectante ?? null,
      props.conservante ?? null,
      props.Antioxidante ?? null,
      props.create_by,
      props.update_by ?? null,
      props.state,
      props.id_detallePedido,
      props.ptmq ?? false
    )];
  }
}
