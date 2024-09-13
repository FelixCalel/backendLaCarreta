export class CreateTiendaDto {
    constructor(
        public nombre: string,
<<<<<<< HEAD
        public descuento: number,
=======
        public descuento: number = 0, 
>>>>>>> recuperar-cambios
        public estaActivo: boolean,
        public deudorId: number,
        public ciudadId: number,
        public rutaId: number,
<<<<<<< HEAD
        public usuarioCreadoPorId: number,
        public creadoEl: Date = new Date(), 
        public actualizadoEl: Date = new Date(),
        public usuarioActualizadoPorId?: number,  // Hacer opcional
        public usuarioEliminadoPorId?: number     // Hacer opcional
    ) {
        // Redondear el descuento a dos decimales
=======
        public usuarioCreadoPorId?: number,
        public creadoEl: Date = new Date(), 
        public actualizadoEl: Date = new Date(),
        public usuarioActualizadoPorId?: number,  
        public usuarioEliminadoPorId?: number    
    ) {
        this.descuento = Number(this.descuento) || 0;
>>>>>>> recuperar-cambios
        this.descuento = parseFloat(this.descuento.toFixed(2));
    }

    static create(props: { [key: string]: any }): [string?, CreateTiendaDto?] {
        let errores: string[] = [];
  
        if (!props.nombre) errores.push('El nombre es obligatorio.');
<<<<<<< HEAD
        if (props.descuento === undefined) errores.push('El descuento es obligatorio.');
        if (!props.deudorId) errores.push('El ID del deudor es obligatorio.');
        if (!props.ciudadId) errores.push('El ID de la ciudad es obligatorio.');
        if (!props.rutaId) errores.push('El ID de la ruta es obligatorio.');
        if (!props.usuarioCreadoPorId) errores.push('El ID del usuario que crea es obligatorio.');
=======
        if (props.descuento !== undefined && isNaN(Number(props.descuento))) {
            errores.push('El descuento debe ser un número.');
        }
        if (!props.deudorId) errores.push('El ID del deudor es obligatorio.');
        if (!props.ciudadId) errores.push('El ID de la ciudad es obligatorio.');
        if (!props.rutaId) errores.push('El ID de la ruta es obligatorio.');
>>>>>>> recuperar-cambios
  
        if (errores.length > 0) {
            return [errores.join(', '), undefined];
        }
  
<<<<<<< HEAD
        const { nombre, descuento, estaActivo, deudorId, ciudadId, rutaId, usuarioCreadoPorId } = props;
=======
        const { nombre, descuento = 0, estaActivo, deudorId, ciudadId, rutaId, usuarioCreadoPorId } = props;
>>>>>>> recuperar-cambios
        const creadoEl = new Date();
        const actualizadoEl = new Date();
  
        return [undefined, new CreateTiendaDto(nombre, descuento, estaActivo, deudorId, ciudadId, rutaId, usuarioCreadoPorId, creadoEl, actualizadoEl)];
    }
}
