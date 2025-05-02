export class CreateRutaDto {
    constructor(
        public nombre: string,
        public estaActivo: boolean,
        public paisId: number,
        public creadoEl: Date = new Date(), 
        public actualizadoEl: Date = new Date(),
    ) {}

    static create(props: { [key: string]: any }): [string?, CreateRutaDto?] {
        const errores: string[] = [];
        if (!props.nombre)    errores.push('El nombre es obligatorio.');
        if (props.estaActivo === undefined) errores.push('El estado activo es obligatorio.');
        if (!props.paisId)    errores.push('El país es obligatorio.');
      
        if (errores.length > 0) {
          return [errores.join(', '), undefined];
        }
      
        const { nombre, estaActivo, paisId } = props;
        const creadoEl      = new Date();
        const actualizadoEl = new Date();
      
        return [undefined, new CreateRutaDto(
          nombre,
          estaActivo,
          paisId,
          creadoEl,
          actualizadoEl
        )];
      }
      
}
