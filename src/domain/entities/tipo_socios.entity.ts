

export class TipoSocio {


    constructor(
        public id: number,
        public nombres: string,
        public activo: boolean,
        public created_at: Date,
        public updated_at: Date
    ){}


    public static fromObject( object: {[ key: string] : any}){
        const {
               id,
               nombres,
               activo,
               created_at,
               update_at
        } = object

        return new TipoSocio(
               id,
               nombres,
               activo,
               created_at,
               update_at
        );
    }      
}