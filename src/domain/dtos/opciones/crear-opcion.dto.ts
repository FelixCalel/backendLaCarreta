export class CrearOpcionDto {
    private constructor(
        public nombre: string,
        public descripcion: string,
        public ruta: string,
        public icono: string,
        public estado: boolean,
        public created_at: Date,
        public updated_at: Date, 
        public created_by: number,
        public updated_by: number
    ){}

    static create(props: {[key: string]: any }): [string?, CrearOpcionDto?]{
        props.sync = false 
        console.log(props);

        let errores: string[] = [];
        if(!props.nombre){
            errores.push('El nombre del option es obligatorio.');
        }
        if(!props.ruta){
            errores.push('La ruta es obligatorio.');
        }
       

        if(errores.length > 0){
            return [errores.join(', '), undefined];
        }

        const {
            nombre,
            descripcion,
            ruta,
            icono,
            estado,
            created_at,
            updated_at,
            created_by,
            updated_by
        } = props 
        return ['SUCCESS', new CrearOpcionDto(
            nombre,
            descripcion,
            ruta,
            icono,
            estado,
            created_at,
            updated_at,
            created_by,
            updated_by
        )]
    }
}