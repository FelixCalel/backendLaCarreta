// SocioNegocio.ts
export class SocioNegocio {
    id: number;
    // Define el resto de las propiedades aquí...
    created_at: Date;
    update_at: Date;
    created_by?: number;
    update_by?: number;
  
    constructor({ id,  created_at, update_at, created_by, update_by }: Partial<SocioNegocio>) {
      this.id = id!;
      // Inicializa el resto de las propiedades aquí...
      this.created_at = created_at!;
      this.update_at = update_at!;
      this.created_by = created_by;
      this.update_by = update_by;
    }
  
    static fromJson(json: Partial<SocioNegocio>): SocioNegocio {
      return new SocioNegocio(json);
    }
  }
  