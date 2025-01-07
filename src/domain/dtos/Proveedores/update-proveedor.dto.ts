export class ActualizarProveedorDto {


    constructor(
        public id: number,
        public nombre: string,
        public estaActivo: boolean,
        public creadoEl: Date,
    ){}

    get values(){

        const returnObj: {[key: string]:any} ={}
        if(this.id) returnObj.id = this.id;
        if(this.nombre) returnObj.nombre = this.nombre;
        if(this.estaActivo) returnObj.estaActivo = this.estaActivo;
        if(this.creadoEl) returnObj.creadoEl = this.creadoEl;

        return returnObj;
    }

    static create (props: {[key:string]: any }): [string?, ActualizarProveedorDto?]{

        const {
            id,
            nombre,
            estaActivo,
            creadoEl,
        } = props

        let newUpdateAt = new Date();
        props.updated_at = newUpdateAt;

        console.log(props);
        if(!id || isNaN( Number(id))){
            return ['id no  es un numero valido.']
        }

        return [undefined, new ActualizarProveedorDto(
            id,nombre,estaActivo,creadoEl)];
        }

}