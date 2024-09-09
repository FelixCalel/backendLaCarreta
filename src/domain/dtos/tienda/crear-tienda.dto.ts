export class CreateTiendaDto {
    constructor(
        public nombre: string,
        public descuento: number,
        public estaActivo: boolean,
        public deudorId: number,
        public ciudadId: number,
        public rutaId: number,
        public usuarioCreadoPorId: number,
        public creadoEl: Date = new Date(), 
        public actualizadoEl: Date = new Date(),
        public usuarioActualizadoPorId?: number,  // Hacer opcional
        public usuarioEliminadoPorId?: number     // Hacer opcional
    ) {
        // Redondear el descuento a dos decimales
        this.descuento = parseFloat(this.descuento.toFixed(2));
    }

    static create(props: { [key: string]: any }): [string?, CreateTiendaDto?] {
        let errores: string[] = [];
  
        if (!props.nombre) errores.push('El nombre es obligatorio.');
        if (props.descuento === undefined) errores.push('El descuento es obligatorio.');
        if (!props.deudorId) errores.push('El ID del deudor es obligatorio.');
        if (!props.ciudadId) errores.push('El ID de la ciudad es obligatorio.');
        if (!props.rutaId) errores.push('El ID de la ruta es obligatorio.');
        if (!props.usuarioCreadoPorId) errores.push('El ID del usuario que crea es obligatorio.');
  
        if (errores.length > 0) {
            return [errores.join(', '), undefined];
        }
  
        const { nombre, descuento, estaActivo, deudorId, ciudadId, rutaId, usuarioCreadoPorId } = props;
        const creadoEl = new Date();
        const actualizadoEl = new Date();
  
        return [undefined, new CreateTiendaDto(nombre, descuento, estaActivo, deudorId, ciudadId, rutaId, usuarioCreadoPorId, creadoEl, actualizadoEl)];
    }
}
