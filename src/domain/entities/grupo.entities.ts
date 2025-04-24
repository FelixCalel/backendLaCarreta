export class Grupo {
    id: number;
    name: string;
    create_at: Date;
    update_at?: Date;
    create_by: number;
    update_by?: number;
    state: boolean;
  
    constructor({
        id,
        name,
        create_at,
        update_at,
        create_by,
        update_by,
        state,
    }: Partial<Grupo>) {
        this.id = id!;
        this.name = name!;
        this.create_at = create_at!;
        this.update_at = update_at!;
        this.create_by = create_by!;
        this.update_by = update_by!;
        this.state = state!;
    }
  
    static fromJson(json: Partial<Grupo>): Grupo {
      return new Grupo(json);
    }
  
    public static fromObject(object: { [key: string]: any }): Grupo {
      const {
        id,
        name,
        create_at,
        update_at,
        create_by,
        update_by,
        state,
      } = object;
  
      return new Grupo({
        id,
        name,
        create_at,
        update_at,
        create_by,
        update_by,
        state,
      });
    }
  }