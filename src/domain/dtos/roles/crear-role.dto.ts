export class CrearRoleDto {
    private constructor(
        public nombre: string,
        public descripcion: string,
        public estado: boolean,
        public created_at: Date,
        public updated_at: Date,
        public created_by: number,
        public updated_by: number
    ) { }

    static create(props: { [key: string]: any }): [string?, CrearRoleDto?] {
        props.sync = false
        console.log(props);

        let errores: string[] = [];
        if (!props.nombre) {
            errores.push('El nombre del role es obligatorio.');
        }

        // Asegurar que estado siempre sea un booleano real
        if (props.estado === undefined || props.estado === null) {
            props.estado = false;
        } else {
            props.estado = Boolean(props.estado);
        }

        if (errores.length > 0) {
            return [errores.join(', '), undefined];
        }

        const {
            nombre,
            descripcion,
            estado,
            created_at,
            updated_at,
            created_by,
            updated_by
        } = props
        return ['SUCCESS', new CrearRoleDto(
            nombre,
            descripcion,
            estado,
            created_at,
            updated_at,
            created_by,
            updated_by
        )]
    }
}