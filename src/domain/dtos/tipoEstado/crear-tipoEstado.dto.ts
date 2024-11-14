export class CreateTipoEstadoDto {
    constructor(
        public nombre: string,
        public descripcion?: string | null,
        public creadoEl: Date = new Date(),
        public actualizadoEl: Date = new Date(),
    ) {}

    static create(props: { [key: string]: any }): [string?, CreateTipoEstadoDto?] {
        let errores: string[] = [];
  
        if (!props.nombre) errores.push('El nombre es obligatorio.');
  
        if (errores.length > 0) {
            return [errores.join(', '), undefined];
        }
  
        const { nombre, descripcion } = props;
        const creadoEl = new Date();
        const actualizadoEl = new Date();
  
        return [undefined, new CreateTipoEstadoDto(nombre, descripcion, creadoEl, actualizadoEl)];
    }
}
