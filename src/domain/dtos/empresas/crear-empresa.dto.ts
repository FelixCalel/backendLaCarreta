export class CrearEmpresaDto {


    private  constructor(
   
        public nombre: string,
        public dbsap: string,
        public ipsap: string,
        public activo: boolean,
        public created_at: Date, 
        public update_at: Date,
    ){}

    static create(props: {[key: string]: any } ): [string?,CrearEmpresaDto?]{

        props.sync = false
        console.log(props)
        // Lista para acumular mensajes de error de validación
        let errores: string[] = [];
        
         // Validación: Verificar si el correo electrónico está vacío
         if (!props.nombre) {
            errores.push('El nombre es obligatorio.');
        }
    
         
    
         
    
        // Agrega aquí más validaciones según sea necesario...
    
            // Verificar si hubo errores de validación
            if (errores.length > 0) {
                // Retornar el primer error encontrado y null en lugar del DTO
                return [errores.join(', '), undefined];
            }

            const {
         
                nombre,
                dbsap,
                ipsap,
                activo,
                created_at,
                update_at
                
            } = props
            return ['SUCCESS', new CrearEmpresaDto(
               
                nombre,
                dbsap,
                ipsap,
                activo,
                created_at,
                update_at
            )]
        }

}    