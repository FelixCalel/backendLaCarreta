



export class ActualizarAsignarRMOPDto {


    constructor(
        public id: number,
        public role_id: number,
        public modulo_id: number,
        public opcion_id: number,
        public permiso_id: number,
        public created_at: Date, 
        public updated_at: Date,
        public created_by: Number,
        public updated_by: Number
    ){}

    get values(){

        const returnObj: {[key: string]:any} ={}
        if(this.id) returnObj.id = this.id;
        if(this.role_id) returnObj.role_id = this.role_id;
        if(this.modulo_id) returnObj.modulo_id = this.modulo_id;
        if(this.opcion_id) returnObj.opcion_id = this.opcion_id;
        if(this.permiso_id) returnObj.permiso_id = this.permiso_id;

        return returnObj;
    }

    static create (props: {[key:string]: any }): [string?, ActualizarAsignarRMOPDto?]{

        const {
            id,
            role_id,
            modulo_id,
            opcion_id,
            permiso_id,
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

        return [undefined, new ActualizarAsignarRMOPDto(
            id,role_id,modulo_id,opcion_id,permiso_id,created_at,updated_at,created_by,updated_by)];
        }

}