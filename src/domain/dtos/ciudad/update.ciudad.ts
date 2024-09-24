export class UpdateCiudadDto {
    public readonly id: number;
    public readonly nombre?: string;
    public readonly estaActivo?: boolean;
    public readonly paisId?: number;  // Asegúrate de que paisId esté aquí
    public readonly actualizadoEl?: Date;
  
    private constructor(
      id: number,
      nombre?: string,
      estaActivo?: boolean,
      paisId?: number,
      actualizadoEl?: Date
    ) {
      this.id = id;
      this.nombre = nombre;
      this.estaActivo = estaActivo;
      this.paisId = paisId; // Aquí incluimos paisId
      this.actualizadoEl = actualizadoEl;
    }
  
    public static create(input: any): [string | null, UpdateCiudadDto | null] {
      const { id, nombre, estaActivo, paisId } = input;
  
      if (!id) {
        return ['ID es requerido', null];
      }
  
      // Valida que `paisId` sea un número si está presente
      if (paisId && isNaN(Number(paisId))) {
        return ['paisId debe ser un número válido', null];
      }
  
      return [null, new UpdateCiudadDto(id, nombre, estaActivo, paisId, new Date())];
    }
  }
  