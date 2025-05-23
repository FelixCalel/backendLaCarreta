export class UpdateAsignacionAreaDto {
    private constructor(
        public id: number,
        public id_area?: number,
        public productoId?: number,
        public create_at?: Date,
        public update_at?: Date,
        public create_by?: number,
        public update_by?: number,
        public state?: boolean,
    ) {}

    get values() {
        const obj: { [key: string]: any } = {};
        if (this.productoId !== undefined) obj.productoId = this.productoId;
        if (this.create_at !== undefined) obj.create_at = this.create_at;
        if (this.update_at !== undefined) obj.update_at = this.update_at;
        if (this.create_by !== undefined) obj.create_by = this.create_by;
        if (this.update_by !== undefined) obj.update_by = this.update_by;
        if (this.state !== undefined) obj.state = this.state;
        return obj;
    }

    static create(props: { [key: string]: any }): [string?, UpdateAsignacionAreaDto?] {
        const { id, id_area, productoId, create_at, update_at, create_by, update_by, state } = props;

        const errores: string[] = [];

        if (!id || isNaN(Number(id))) {
            errores.push("El id es obligatorio y debe ser un número válido.");
        }

        const newUpdateAt = new Date();
        props.update_at = newUpdateAt;

        if (errores.length > 0) {
            return [errores.join(", "), undefined];
        }

        return [
            undefined,
            new UpdateAsignacionAreaDto(
                id,
                id_area,
                productoId,
                create_at,
                update_at ?? newUpdateAt,
                create_by,
                update_by,
                state
            )
        ];
    }
}