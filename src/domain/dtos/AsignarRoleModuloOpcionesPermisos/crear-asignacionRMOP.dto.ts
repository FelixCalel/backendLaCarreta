




export class CrearAsignacionRMOPDto {
    private constructor(
        public role_id: number,
        public modulo_id: number,
        public opcion_id: number,
        public permiso_id: number,
        public created_at: Date,
        public updated_at: Date, 
        public created_by: number,
        public updated_by: number
    ){}

    static create(props: {[key: string]: any }): [string?, CrearAsignacionRMOPDto?]{
        props.sync = false 
        console.log(props);

        let errores: string[] = [];

        if(!props.role_id){
            errores.push('El role es obligatorio.');
        }
        if(!props.modulo_id){
            errores.push('El modulo es obligatorio.');
        }
        if(!props.opcion_id){
            errores.push('La opcion es obligatorio.');
        }
        if(!props.permiso_id){
            errores.push('El permiso es obligatorio.');
        }
       

        if(errores.length > 0){
            return [errores.join(', '), undefined];
        }

        const {
            role_id,
            modulo_id,
            opcion_id,
            permiso_id,
            created_at,
            updated_at,
            created_by,
            updated_by
        } = props 
        return ['SUCCESS', new CrearAsignacionRMOPDto(
            role_id,
            modulo_id,
            opcion_id,
            permiso_id,
            created_at,
            updated_at,
            created_by,
            updated_by
        )]
    }
}