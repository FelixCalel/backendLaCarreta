export class CreatePaisDto {
    constructor(
        public nombre: string,
        public estaActivo: boolean,  
        public creadoEl: Date,       
        public actualizadoEl: Date   
    ) {}

    static create(props: { [key: string]: any }): [string?, CreatePaisDto?] {
        let errores: string[] = [];

        if (!props.nombre) {
            errores.push('El nombre es obligatorio.');
        }

        if (errores.length > 0) {
            return [errores.join(', '), undefined];
        }

        const { nombre, estaActivo } = props;
        const creadoEl = new Date();         
        const actualizadoEl = new Date();   

        return [undefined, new CreatePaisDto(
            nombre, estaActivo, creadoEl, actualizadoEl
        )];
    }

    toPlainObject() {
        return {
            nombre: this.nombre,
            estaActivo: this.estaActivo,   
            creadoEl: this.creadoEl,        
            actualizadoEl: this.actualizadoEl 
        };
    }
}
