export class CreateQaPedidoDto {
    constructor(
        public pedidoProduccionId: number,
        public loteId: number,
        public caracteristicas: string,
        public cantidad: number,
        public id_unidadMedida: number,
        public createdBy: number,
        public updatedBy: number,
        public observaciones: string | null = null,
        public estado: boolean = true,
        public muestreoId: number | null = null,
        public createdAt: Date = new Date(),
        public updatedAt: Date = new Date(),
    ) { }

    static create(props: { [key: string]: any }): [string?, CreateQaPedidoDto?] {
        const errores: string[] = [];

        const pedidoProduccionId = props.pedidoProduccionId ?? props.pedidoId;
        if (pedidoProduccionId === undefined || isNaN(Number(pedidoProduccionId))) {
            errores.push('pedidoProduccionId (o pedidoId) es obligatorio y debe ser numérico.');
        }

        if (props.loteId === undefined || isNaN(Number(props.loteId))) {
            errores.push('loteId es obligatorio y debe ser numérico.');
        }

        if (!props.caracteristicas || String(props.caracteristicas).trim().length === 0) {
            errores.push('caracteristicas es obligatorio.');
        }

        if (props.cantidad === undefined || isNaN(Number(props.cantidad))) {
            errores.push('cantidad es obligatoria y debe ser numérica.');
        }

        const id_unidadMedida = props.id_unidadMedida ?? props.idUnidadMedida;
        if (id_unidadMedida === undefined || isNaN(Number(id_unidadMedida))) {
            errores.push('id_unidadMedida es obligatorio y debe ser numérico.');
        }

        const createdBy = props.createdBy ?? props.usuarioId ?? 1;
        const updatedBy = props.updatedBy ?? createdBy;

        if (isNaN(Number(createdBy))) errores.push('createdBy debe ser numérico.');

        if (errores.length) return [errores.join(' '), undefined];

        const dto = new CreateQaPedidoDto(
            Number(pedidoProduccionId),
            Number(props.loteId),
            String(props.caracteristicas),
            Number(props.cantidad),
            Number(id_unidadMedida),
            Number(createdBy),
            Number(updatedBy),
            props.observaciones ?? null,
            props.estado !== undefined ? Boolean(props.estado) : true,
            props.muestreoId !== undefined ? Number(props.muestreoId) : null,
            new Date(),
            new Date(),
        );

        return [undefined, dto];
    }

    toPlainObject() {
        return {
            pedidoProduccionId: this.pedidoProduccionId,
            loteId: this.loteId,
            caracteristicas: this.caracteristicas,
            cantidad: this.cantidad,
            id_unidadMedida: this.id_unidadMedida,
            observaciones: this.observaciones,
            estado: this.estado,
            muestreoId: this.muestreoId,
            createdBy: this.createdBy,
            updatedBy: this.updatedBy,
            createdAt: this.createdAt,
            updatedAt: this.updatedAt,
        };
    }
}
