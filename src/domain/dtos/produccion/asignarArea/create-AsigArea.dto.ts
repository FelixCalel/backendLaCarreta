export class CreateAsignacionAreaDto {
    private constructor(
        public id_area: number,
        public productoId: number,
        public create_at: Date,
        public update_at: Date,
        public create_by: number,
        public state: boolean,
        public update_by?: number
    ) {}

    static create(props: { [key: string]: any }): [string?, CreateAsignacionAreaDto?] {
        const errores: string[] = [];

        if (!props.id_area || isNaN(Number(props.id_area))) {
            errores.push("El campo 'id_area' es obligatorio y debe ser numérico.");
        }

        if (!props.productoId || isNaN(Number(props.productoId))) {
            errores.push("El campo 'productoId' es obligatorio y debe ser numérico.");
        }

        if (!props.create_by || isNaN(Number(props.create_by))) {
            errores.push("El campo 'create_by' es obligatorio y debe ser numérico.");
        }

        if (typeof props.state !== "boolean") {
            errores.push("El campo 'state' es obligatorio y debe ser booleano.");
        }

        if (errores.length > 0) return [errores.join(", "), undefined];

        const { id_area, productoId, create_by, update_by, state } = props;
        const now = new Date();

        return [
            undefined,
            new CreateAsignacionAreaDto(
                id_area,
                productoId,
                now,
                now,
                create_by,
                state,
                update_by
            )
        ];
    }
}