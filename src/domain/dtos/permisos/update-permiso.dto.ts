export class ActualizarPermisoDto {


    constructor(
        public id: number,
        public nombre: string,
        public descripcion: string,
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
        if(this.estado) returnObj.estado = this.estado;

        return returnObj;
    }

    static create (props: {[key:string]: any }): [string?, ActualizarPermisoDto?]{

        const {
            id,
            nombre,
            descripcion,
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

        return [undefined, new ActualizarPermisoDto(
            id,nombre,descripcion,estado,created_at,updated_at,created_by,updated_by)];
        }

}