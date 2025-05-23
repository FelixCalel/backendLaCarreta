export class Mesa {
    id: number;
    name: string;
    descripcion?: string;
    create_at: Date;
    update_at?: Date;
    create_by: number;
    update_by?: number;
    state: boolean;
  
    constructor({
        id,
        name,
        descripcion,
        create_at,
        update_at,
        create_by,
        update_by,
        state,
    }: Partial<Mesa>) {
        this.id = id!;
        this.name = name!;
        this.descripcion = descripcion!;
        this.create_at = create_at!;
        this.update_at = update_at!;
        this.create_by = create_by!;
        this.update_by = update_by!;
        this.state = state!;
    }
  
    static fromJson(json: Partial<Mesa>): Mesa {
      return new Mesa(json);
    }
  
    public static fromObject(object: { [key: string]: any }): Mesa {
      const {
        id,
        name,
        descripcion,
        create_at,
        update_at,
        create_by,
        update_by,
        state,
      } = object;
  
      return new Mesa({
        id,
        name,
        descripcion,
        create_at,
        update_at,
        create_by,
        update_by,
        state,
      });
    }
  }