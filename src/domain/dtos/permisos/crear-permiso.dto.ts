export class CrearPermisoDto {
    private constructor(
        public id: number,
        public nombre: string,
        public descripcion: string,
        public estado: boolean,
        public created_at: Date,
        public updated_at: Date, 
        public created_by: number,
        public updated_by: number
    ){}

    static create(props: {[key: string]: any }): [string?, CrearPermisoDto?]{
        props.sync = false 
        console.log(props);

        let errores: string[] = [];
        if(!props.nombre){
            errores.push('El nombre del permiso es obligatorio.');
        }
    
       

        if(errores.length > 0){
            return [errores.join(', '), undefined];
        }

        const {
            id,
            nombre,
            descripcion,
            estado,
            created_at,
            updated_at,
            created_by,
            updated_by
        } = props 
        return ['SUCCESS', new CrearPermisoDto(
            id,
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