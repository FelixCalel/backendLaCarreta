import { CustomError } from "../errors/custom.error";

export class ProdReceta {
  constructor(
    public item: number,
    public descripcion: string | null,
    public cantidadBase: number,
    public cantidadRequerida: number,
    public nombreUnidad: string,
    public idAlmacen: number,
    public productosId: number,
    public createBy: number,
    public state: boolean = true,
    public mpUtilizada: number,
    public mp1ra: number,
    public mp2da: number,
    public mp3ra: number,
    public id?: number,
    public createAt?: Date,
    public updateAt?: Date,
    public updateBy?: number
  ) {}

  static fromObject(o: Record<string, unknown>): ProdReceta {
    const req = (k: string) =>
      o[k] == null && CustomError.badRequest(`El campo "${k}" es obligatorio`);

    req("item");
    req("productosId");
    req("idAlmacen");

    return new ProdReceta(
      Number(o.item),
      o.descripcion == null ? null : String(o.descripcion),
      Number(o.cantidadBase ?? 1),
      Number(o.cantidadRequerida ?? 1),
      String(o.nombreUnidad ?? "Unidad"),
      Number(o.idAlmacen),
      Number(o.productosId),
      Number(o.createBy ?? 1),
      Boolean(o.state ?? true),
      Number(o.mpUtilizada ?? 0),
      Number(o.mp1ra ?? 0),
      Number(o.mp2da ?? 0),
      Number(o.mp3ra ?? 0),
      Number(o.id),
      o.createAt as Date,
      o.updateAt as Date,
      Number(o.updateBy)
    );
  }
}
