export class ProdAlmacen {
  constructor(
    public id: number,
    public name: string,
    public create_at: Date,
    public update_at: Date,
    public create_by: number,
    public update_by?: number,
    public state?: boolean,
    public descripcion?: string
  ) {}

  static fromObject(obj: { [key: string]: any }): ProdAlmacen {
    const {
      id,
      name,
      create_at,
      update_at,
      create_by,
      update_by,
      state,
      descripcion,
    } = obj;
    if (!id) throw "id is required";
    if (!name) throw "name is required";
    if (!create_at) throw "create_at is required";
    if (!update_at) throw "update_at is required";
    if (!create_by) throw "create_by is required";
    if (state === undefined) throw "state is required";

    return new ProdAlmacen(
      id,
      name,
      create_at,
      update_at,
      create_by,
      update_by,
      state,
      descripcion
    );
  }
}
