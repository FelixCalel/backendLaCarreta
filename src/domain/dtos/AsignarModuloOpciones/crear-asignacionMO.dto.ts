


export class CrearAsignacionMODto {
    private constructor(
        public modulo_id: number,
        public opcion_id: number,
        public created_at: Date,
        public updated_at: Date, 
        public created_by: number,
        public updated_by: number
    ){}

    static create(props: {[key: string]: any }): [string?, CrearAsignacionMODto?]{
        props.sync = false 
        console.log(props);

        let errores: string[] = [];
        if(!props.modulo_id){
            errores.push('El modulo es obligatorio.');
        }
        if(!props.opcion_id){
            errores.push('La opcion es obligatorio.');
        }
       

        if(errores.length > 0){
            return [errores.join(', '), undefined];
        }

        const {
            modulo_id,
            opcion_id,
            created_at,
            updated_at,
            created_by,
            updated_by
        } = props 
        return ['SUCCESS', new CrearAsignacionMODto(
            modulo_id,
            opcion_id,
            created_at,
            updated_at,
            created_by,
            updated_by
        )]
    }
}