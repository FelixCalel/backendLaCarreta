export class CreateRutaDto {
    constructor(
        public nombre: string,
        public estaActivo: boolean,
<<<<<<< HEAD
        public usuarioId: number,
        public creadoEl: Date = new Date(), 
        public actualizadoEl: Date = new Date()
=======
        public paisId: number,
        public creadoEl: Date = new Date(), 
        public actualizadoEl: Date = new Date(),
>>>>>>> recuperar-cambios
    ) {}

    static create(props: { [key: string]: any }): [string?, CreateRutaDto?] {
        let errores: string[] = [];
  
        if (!props.nombre) errores.push('El nombre es obligatorio.');
        if (props.estaActivo === undefined) errores.push('El estado activo es obligatorio.');
<<<<<<< HEAD
        if (!props.usuarioId) errores.push('El ID del usuario es obligatorio.');
=======
>>>>>>> recuperar-cambios
  
        if (errores.length > 0) {
            return [errores.join(', '), undefined];
        }
  
<<<<<<< HEAD
        const { nombre, estaActivo, usuarioId } = props;
        const creadoEl = new Date();
        const actualizadoEl = new Date();
  
        return [undefined, new CreateRutaDto(nombre, estaActivo, usuarioId, creadoEl, actualizadoEl)];
=======
        const { nombre, estaActivo, paisId } = props;
        const creadoEl = new Date();
        const actualizadoEl = new Date();
  
        return [undefined, new CreateRutaDto(nombre, estaActivo, paisId, creadoEl, actualizadoEl)];
>>>>>>> recuperar-cambios
    }
}
