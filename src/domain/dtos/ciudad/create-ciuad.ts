export class CreateCiudadDto {
    constructor(
        public paisId: number,
        public nombre: string,
        public estaActivo: boolean,  
        public creadoEl: Date,       
        public actualizadoEl: Date,
        public direcciones: string,  
    ) {}
    
    static create(props: { [key: string]: any }): [string?, CreateCiudadDto?] {
        let errores: string[] = [];

        if (!props.nombre) {
            errores.push('El nombre es obligatorio.');
        }

        if (errores.length > 0) {
            return [errores.join(', '), undefined];
        }

        const { estadoId, nombre, estaActivo, direcciones } = props;
        const creadoEl = new Date();         
        const actualizadoEl = new Date();   

        return [undefined, new CreateCiudadDto(
            estadoId, nombre, estaActivo, creadoEl, actualizadoEl, direcciones
        )];
    }
    

    toPlainObject() {
        return {
            paisId: this.paisId,
            nombre: this.nombre,
            estaActivo: this.estaActivo,   
            creadoEl: this.creadoEl,        
            actualizadoEl: this.actualizadoEl,
            direcciones: this.direcciones, 
        };
    }
}
