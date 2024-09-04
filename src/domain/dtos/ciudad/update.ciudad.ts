export class UpdateCiudadDto {

    constructor(
        public id: number,               // Este debe ser el ID de la ciudad
        public paisId?: number,          // El paisId debería ser opcional si no es necesario
        public nombre?: string,
        public estaActivo?: boolean, 
        public creadoEl?: Date,      
        public actualizadoEl?: Date  
    ) { }

    get values() {
        const returnObj: { [key: string]: any } = {};
        if (this.id) returnObj.id = this.id;                     // Actualizar el id correctamente
        if (this.nombre) returnObj.nombre = this.nombre;
        if (this.estaActivo !== undefined) returnObj.estaActivo = this.estaActivo; 
        if (this.creadoEl) returnObj.creadoEl = this.creadoEl;
        if (this.actualizadoEl) returnObj.actualizadoEl = this.actualizadoEl;

        return returnObj;
    }

    static create(props: { [key: string]: any }): [string?, UpdateCiudadDto?] {
        const {
            id,           
            nombre,
            estaActivo,   
            creadoEl,     
            actualizadoEl 
        } = props;

        let newUpdatedAt = new Date();
        props.actualizadoEl = newUpdatedAt; 

        console.log(props); 

        if (!id || isNaN(Number(id))) {
            return ['El ID de la ciudad no es un número válido.'];
        }

    
        return [undefined, new UpdateCiudadDto(
            id,      
            undefined,  
            nombre,
            estaActivo,  
            creadoEl, 
            actualizadoEl
        )];
    }
}
