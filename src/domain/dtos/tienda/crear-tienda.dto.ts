export class CreateTiendaDto {
    constructor(
        public nombre: string,
        public descuento: number = 0,  // Valor por defecto de 0
        public estaActivo: boolean,
        public deudorId: number,
        public ciudadId: number,
        public rutaId: number,
        public usuarioCreadoPorId?: number,
        public creadoEl: Date = new Date(), 
        public actualizadoEl: Date = new Date(),
        public usuarioActualizadoPorId?: number,  // Opcional
        public usuarioEliminadoPorId?: number     // Opcional
    ) {
        // Si el descuento es null o undefined, usar 0, y luego redondear a dos decimales
        this.descuento = Number(this.descuento) || 0;
        this.descuento = parseFloat(this.descuento.toFixed(2));
    }

    static create(props: { [key: string]: any }): [string?, CreateTiendaDto?] {
        let errores: string[] = [];
  
        if (!props.nombre) errores.push('El nombre es obligatorio.');
        if (props.descuento !== undefined && isNaN(Number(props.descuento))) {
            errores.push('El descuento debe ser un número.');
        }
        if (!props.deudorId) errores.push('El ID del deudor es obligatorio.');
        if (!props.ciudadId) errores.push('El ID de la ciudad es obligatorio.');
        if (!props.rutaId) errores.push('El ID de la ruta es obligatorio.');
  
        if (errores.length > 0) {
            return [errores.join(', '), undefined];
        }
  
        const { nombre, descuento = 0, estaActivo, deudorId, ciudadId, rutaId, usuarioCreadoPorId } = props;
        const creadoEl = new Date();
        const actualizadoEl = new Date();
  
        return [undefined, new CreateTiendaDto(nombre, descuento, estaActivo, deudorId, ciudadId, rutaId, usuarioCreadoPorId, creadoEl, actualizadoEl)];
    }
}
