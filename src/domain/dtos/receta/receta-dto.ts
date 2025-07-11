export class PedidoRecetaDTO {
    private constructor(
        public item: number,
        public descripcion: string,
        public cantidad_base: number,
        public cantidad_requerida: number,
        public nombre_unidad: string,
        public Almacen: number
    ) { }

    static create(props: { [key: string]: any }): [string?, PedidoRecetaDTO?] {
        const errores: string[] = [];

        if (!props.item) errores.push('El campo "item" es obligatorio.');
        if (!props.descripcion) errores.push('La "descripcion" es obligatoria.');
        if (props.cantidad_base == null) errores.push('La "cantidad_base" es obligatoria.');
        if (props.cantidad_requerida == null) errores.push('La "cantidad_requerida" es obligatoria.');
        if (!props.nombre_unidad) errores.push('El "nombre_unidad" es obligatorio.');
        if (!props.Almacen) errores.push('El "Almacen" es obligatorio.');

        if (errores.length > 0) {
            return [errores.join(', '), undefined];
        }

        const {
            item,
            descripcion,
            cantidad_base,
            cantidad_requerida,
            nombre_unidad,
            Almacen,
        } = props;

        return ['SUCCESS', new PedidoRecetaDTO(
            item,
            descripcion,
            cantidad_base,
            cantidad_requerida,
            nombre_unidad,
            Almacen
        )];
    }
}
