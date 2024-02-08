// com_documento_clientes.ts
export class ComDocumentoClientes {
    id: number;
    socioNegocioId: number;
    path: string;
    nombre: string;
    created_at: Date;
    update_at: Date;
    created_by?: number;
    update_by?: number;
    sync?: boolean;
  
    constructor({ id, socioNegocioId, path, nombre, created_at, update_at, created_by, update_by, sync }: Partial<ComDocumentoClientes>) {
      this.id = id!;
      this.socioNegocioId = socioNegocioId!;
      this.path = path!;
      this.nombre = nombre!;
      this.created_at = created_at!;
      this.update_at = update_at!;
      this.created_by = created_by;
      this.update_by = update_by;
      this.sync = sync;
    }
  
    static fromJson(json: Partial<ComDocumentoClientes>): ComDocumentoClientes {
      return new ComDocumentoClientes(json);
    }
  }
  