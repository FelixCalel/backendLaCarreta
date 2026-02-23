export class Area {
  id: number;
  nombre: string;
  encargado_id: number;
  opcion_id: number;
  create_at: Date;
  update_at: Date;
  create_by: number;
  update_by?: number;
  state: boolean;

  constructor({
    id,
    nombre,
    encargado_id,
    opcion_id,
    create_at = new Date(),
    update_at = new Date(),
    create_by,
    update_by,
    state = true
  }: Partial<Area>) {
    if (id === undefined) throw new Error("El campo 'id' es obligatorio.");
    if (encargado_id === undefined) throw new Error("El campo 'encargado_id' es obligatorio.");
    if (opcion_id === undefined) throw new Error("El campo 'opcion_id' es obligatorio.");
    if (create_by === undefined) throw new Error("El campo 'create_by' es obligatorio.");

    this.id = id;
    this.nombre = nombre || "Área Sin Nombre";
    this.encargado_id = encargado_id;
    this.opcion_id = opcion_id;
    this.create_at = create_at;
    this.update_at = update_at;
    this.create_by = create_by;
    this.update_by = update_by;
    this.state = state;
  }

  static fromJson(json: Partial<Area>): Area {
    return new Area(json);
  }

  static fromObject(object: { [key: string]: any }): Area {
    return new Area({
      id: object.id,
      nombre: object.nombre,
      encargado_id: object.encargado_id,
      opcion_id: object.opcion_id,
      create_at: object.create_at,
      update_at: object.update_at,
      create_by: object.create_by,
      update_by: object.update_by,
      state: object.state
    });
  }

  toPlainObject() {
    return {
      id: this.id,
      nombre: this.nombre,
      encargado_id: this.encargado_id,
      opcion_id: this.opcion_id,
      create_at: this.create_at,
      update_at: this.update_at,
      create_by: this.create_by,
      update_by: this.update_by,
      state: this.state
    };
  }
}
