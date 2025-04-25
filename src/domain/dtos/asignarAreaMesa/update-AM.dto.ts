export class UpdateAsignarAMDto {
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
    ) {}

    get values() {
        const obj: { [key: string]: any } = {};
        if (this.id_area !== undefined) obj.id_area = this.id_area;
        if (this.id_mesa !== undefined) obj.id_mesa = this.id_mesa;
        if (this.create_at !== undefined) obj.create_at = this.create_at;
        if (this.update_at !== undefined) obj.update_at = this.update_at;
        if (this.create_by !== undefined) obj.create_by = this.create_by;
        if (this.state !== undefined) obj.state = this.state;
        return obj;
    }

    static create(props: { [key: string]: any }): [string?, UpdateAsignarAMDto?] {
        const {
            id,
            id_area,
            id_mesa,
            create_at,
            update_at,
            create_by,
            state,
            update_by,
            comentario
        }   = props;

        const errores: string[] = [];

        const newUpdateAt = new Date();
        props.update_at = newUpdateAt;

        if (errores.length > 0) {
            return [errores.join(", "), undefined];
        }

        return [
            undefined,
            new UpdateAsignarAMDto(
                id,
                id_area,
                id_mesa,
                create_at,
                update_at ?? newUpdateAt,
                create_by,
                state,
                update_by,
                comentario
            )
        ];
    }
}