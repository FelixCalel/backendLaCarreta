export class CreateAsignarAMDto {
    private constructor(
        public id: number,
        public id_area: number,
        public id_mesa: number,
        public create_at: Date = new Date(),
        public update_at: Date = new Date(),
        public create_by: number,
        public state: boolean = true,
        public update_by?: number,
        public comentario?: string,
    ){}

    static create(props: { [key: string]: any }): [string?, CreateAsignarAMDto?] {
        const errores: string[] = [];


        if (!props.id_area || isNaN(Number(props.id_area))) {
            errores.push("El campo 'id_area' es obligatorio y debe ser numérico.");
        }

        if (!props.id_mesa || isNaN(Number(props.id_mesa))) {
            errores.push("El campo 'id_mesa' es obligatorio y debe ser numérico.");
        }

        if (!props.create_by || isNaN(Number(props.create_by))) {
            errores.push("El campo 'create_by' es obligatorio y debe ser numérico.");
        }

        if (errores.length > 0) return [errores.join(", "), undefined];

        const { id, id_area, id_mesa, comentario, create_by, update_by, state } = props;
        
        return [
            undefined,
            new CreateAsignarAMDto(
                id!,
                id_area,
                id_mesa,
                new Date(),
                new Date(),
                create_by,
                state,
                update_by,
                comentario
            )
        ];
    }

}