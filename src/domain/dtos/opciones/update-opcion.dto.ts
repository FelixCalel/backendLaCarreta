export class ActualizarOpcionDto {


    constructor(
        public id: number,
        public nombre: string,
        public descripcion: string,
        public ruta: string,
        public icono: string,
        public estado: boolean,
        public created_at: Date, 
        public updated_at: Date,
        public created_by: Number,
        public updated_by: Number
    ){}

    get values(){

        const returnObj: {[key: string]:any} ={}
        if(this.id) returnObj.id = this.id;
        if(this.nombre) returnObj.nombre = this.nombre;
        if(this.descripcion) returnObj.descripcion = this.descripcion;
        if(this.ruta) returnObj.ruta = this.ruta;
        if(this.icono) returnObj.icono = this.icono;
        if(this.estado) returnObj.estado = this.estado;
       

        return returnObj;
    }

    static create (props: {[key:string]: any }): [string?, ActualizarOpcionDto?]{

        const {
            id,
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

        let newUpdateAt = new Date();
        props.updated_at = newUpdateAt;

        console.log(props);
        if(!id || isNaN( Number(id))){
            return ['id no  es un numero valido.']
        }

        return [undefined, new ActualizarOpcionDto(
            id,nombre,descripcion,ruta,icono,estado,created_at,updated_at,created_by,updated_by)];
        }

}