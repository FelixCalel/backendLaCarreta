export class CreateProdRecetaDTO {
  private constructor(
    public item: number,
    public descripcion: string | null,
    public cantidadBase: number,
    public cantidadRequerida: number,
    public nombreUnidad: string,
    public mpUtilizada: number,
    public mp1ra: number,
    public mp2da: number,
    public mp3ra: number,
    public id_almacen: number,
    public productosId: number
  ) {}

  static create(p: Record<string, unknown>): [string, CreateProdRecetaDTO?] {
    const err: string[] = [];
    const req = (k: string) =>
      p[k] == null ? err.push(`"${k}" es obligatorio`) : undefined;
    req("item");
    req("productosId");
    req("cantidadBase");
    req("id_almacen");
    req("cantidadRequerida");

    if (err.length) return [err.join(", ")];

    return [
      "SUCCESS",
      new CreateProdRecetaDTO(
        Number(p.item),
        p.descripcion == null ? null : String(p.descripcion),
        Number(p.cantidadBase),
        Number(p.cantidadRequerida),
        String(p.nombreUnidad ?? "Unidad"),
        Number(p.mpUtilizada),
        Number(p.mp1ra),
        Number(p.mp2da),
        Number(p.mp3ra),
        Number(p.id_almacen),
        Number(p.productosId)
      ),
    ];
  }
}
