export class CrearProveedorDto {
    private constructor(
        public nombre: string,
        public estaActivo: boolean,
        public creadoEl: Date,
    ){}

    static create(props: {[key: string]: any }): [string?, CrearProveedorDto?]{
        props.sync = false 
        console.log(props);

        let errores: string[] = [];
        if(!props.nombre){
            errores.push('El nombre del proveedor es obligatorio.');
        }
       

        if(errores.length > 0){
            return [errores.join(', '), undefined];
        }

        const {
            nombre,
            estaActivo,
            creadoEl,
        } = props 
        return ['SUCCESS', new CrearProveedorDto(
            nombre,
            estaActivo,
            creadoEl,
        )]
    }
}