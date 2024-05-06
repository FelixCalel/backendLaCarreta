export class ActualizarEmpresaDto {


    constructor(
        public id: number,
        public nombre: string,
        public dbsap: string,
        public ipsap: string,
        public activo: boolean,
        public created_at: Date,
        public update_at: Date
    ){}

    get values(){

        const returnObj: {[key: string]:any} ={}
        if(this.id) returnObj.id = this.id;
        if(this.nombre) returnObj.nombre = this.nombre;
        if(this.dbsap) returnObj.dbsap = this.dbsap;
        if(this.ipsap) returnObj.ipsap = this.ipsap;
        if(this.activo) returnObj.activo = this.activo;
        if(this.created_at) returnObj.created_at = this.created_at;
        if(this.update_at) returnObj.update_at = this.update_at;
        return returnObj;
    }

    static create (props: {[key:string]: any }): [string?, ActualizarEmpresaDto?]{

        const {
            id,
            nombre,
            dbsap,
            ipsap,
            activo,
            created_at,
            update_at
        } = props

        let newUpdateAt = new Date();
        props.update_at = newUpdateAt;

        console.log(props);
        if(!id || isNaN( Number(id))){
            return ['id no  es un numero valido.']
        }

        return [undefined, new ActualizarEmpresaDto(
            id,nombre,dbsap,ipsap,activo,created_at,update_at)];
        }

}