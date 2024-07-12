export class CreateCompanyDto {

    private  constructor(
   
        public name: string,
        public alias: string,
        public nit: string,
        public db: boolean,
        public ipdb: string, 
        public isActive: Boolean,
        public createAt: Date,
        public updateAt: Date

    ){}

    static create(props: {[key: string]: any } ): [string?,CreateCompanyDto?]{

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
         
                name,
                alias,
                nit,
                db,
                ipdb,
                isActive,
                createAt,
                updateAt
                
            } = props
            return ['SUCCESS', new CreateCompanyDto(
               
                name,
                alias,
                nit,
                db,
                ipdb,
                isActive,
                createAt,
                updateAt
            )]
        }

}    