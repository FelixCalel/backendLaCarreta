export class AvanzarEtapaDto {
  private constructor(
    public pedido_id: number,
    public usuario_id: number,
    public update_at?: Date
  ) {}

  get values() {
    const obj: { [key: string]: any } = {};
    obj.pedido_id = this.pedido_id;
    obj.usuario_id = this.usuario_id;
    if (this.update_at !== undefined) obj.update_at = this.update_at;
    return obj;
  }

  static create(props: { [key: string]: any }): [string?, AvanzarEtapaDto?] {
    const { pedido_id, usuario_id } = props;
    const errores: string[] = [];

    if (typeof pedido_id !== "number" || isNaN(pedido_id)) {
      errores.push("pedido_id inválido");
    }

    if (typeof usuario_id !== "number" || isNaN(usuario_id)) {
      errores.push("usuario_id inválido");
    }

    const update_at = new Date();

    if (errores.length > 0) {
      return [errores.join(", "), undefined];
    }

    return [
      undefined,
      new AvanzarEtapaDto(
        pedido_id,
        usuario_id,
        update_at
      )
    ];
  }
}
