export class UpdatePedidoProduccionDto {
  private constructor(
    public id: number,
    public cantidadUnidad?: number,
    public completo?: boolean,
    public despacho?: number,
    public faltante?: number,
    public cantidad?: number,
    public trazabilidad_Prod?: string,
    public trazabilidad_Dig?: string,
    public mp1ra?: number,
    public mp2da?: number,
    public mp3ra?: number,
    public mpUtilizada?: number,
    public mpSobrante?: number,
    public rechazo?: number,
    public basura?: number,
    public detergente?: number,
    public Desinfectante?: number,
    public conservante?: number,
    public Antioxidante?: number,
    public update_by?: number,
    public update_at?: Date,
    public state?: boolean,
    public ptmq?: boolean
  ) { }

  private addIfDefined(obj: { [key: string]: any }, key: string, value: any) {
    if (value !== undefined) obj[key] = value;
  }

  get values() {
    const obj: { [key: string]: any } = {};
    this.addIfDefined(obj, 'cantidadUnidad', this.cantidadUnidad);
    this.addIfDefined(obj, 'completo', this.completo);
    this.addIfDefined(obj, 'despacho', this.despacho);
    this.addIfDefined(obj, 'faltante', this.faltante);
    this.addIfDefined(obj, 'cantidad', this.cantidad);
    this.addIfDefined(obj, 'trazabilidad_Prod', this.trazabilidad_Prod);
    this.addIfDefined(obj, 'trazabilidad_Dig', this.trazabilidad_Dig);
    this.addIfDefined(obj, 'mp1ra', this.mp1ra);
    this.addIfDefined(obj, 'mp2da', this.mp2da);
    this.addIfDefined(obj, 'mp3ra', this.mp3ra);
    this.addIfDefined(obj, 'mpUtilizada', this.mpUtilizada);
    this.addIfDefined(obj, 'mpSobrante', this.mpSobrante);
    this.addIfDefined(obj, 'rechazo', this.rechazo);
    this.addIfDefined(obj, 'basura', this.basura);
    this.addIfDefined(obj, 'detergente', this.detergente);
    this.addIfDefined(obj, 'Desinfectante', this.Desinfectante);
    this.addIfDefined(obj, 'conservante', this.conservante);
    this.addIfDefined(obj, 'Antioxidante', this.Antioxidante);
    this.addIfDefined(obj, 'update_by', this.update_by);
    this.addIfDefined(obj, 'update_at', this.update_at);
    this.addIfDefined(obj, 'state', this.state);
    this.ptmq = this.ptmq ?? false;
    return obj;
  }

  static create(props: { [key: string]: any }): [string?, UpdatePedidoProduccionDto?] {
    const {
      id,
      cantidadUnidad,
      completo,
      despacho,
      faltante,
      cantidad,
      trazabilidad_Prod,
      trazabilidad_Dig,
      mp1ra,
      mp2da,
      mp3ra,
      mpUtilizada,
      mpSobrante,
      rechazo,
      basura,
      detergente,
      Desinfectante,
      conservante,
      Antioxidante,
      update_by,
      update_at,
      state,
      ptmq,
    } = props;

    const errores: string[] = [];

    if (!id || isNaN(Number(id))) {
      errores.push("El id es obligatorio y debe ser un número válido.");
    }

    const newUpdateAt = new Date();
    props.update_at = newUpdateAt;

    if (errores.length > 0) {
      return [errores.join(", "), undefined];
    }

    return [
      undefined,
      new UpdatePedidoProduccionDto(
        id,
        cantidadUnidad,
        completo,
        despacho,
        faltante,
        cantidad,
        trazabilidad_Prod,
        trazabilidad_Dig,
        mp1ra,
        mp2da,
        mp3ra,
        mpUtilizada,
        mpSobrante,
        rechazo,
        basura,
        detergente,
        Desinfectante,
        conservante,
        Antioxidante,
        update_by,
        update_at ?? newUpdateAt,
        state,
        ptmq ?? false
      )
    ];
  }
}
