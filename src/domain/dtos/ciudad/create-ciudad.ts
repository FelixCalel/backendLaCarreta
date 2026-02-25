export class CreateCiudadDto {
    constructor(
        public paisId: number,
        public nombre: string,
        public estaActivo: boolean,  
        public creadoEl: Date,       
        public actualizadoEl: Date,
    ) {}

    static create(props: { [key: string]: any }): [string?, CreateCiudadDto?] {
        let errores: string[] = [];

        if (!props.nombre) {
            errores.push('El nombre es obligatorio.');
        }

        if (errores.length > 0) {
            return [errores.join(', '), undefined];
        }

        const { paisId, nombre, estaActivo } = props;
        const creadoEl = new Date();         
        const actualizadoEl = new Date();   

        return [undefined, new CreateCiudadDto(
            paisId, nombre, estaActivo, creadoEl, actualizadoEl
        )];
    }

    
    toPlainObject() {
        return {
            paisId: this.paisId,
            nombre: this.nombre,
            estaActivo: this.estaActivo,   
            creadoEl: this.creadoEl,        
            actualizadoEl: this.actualizadoEl,
        };
    }
}
