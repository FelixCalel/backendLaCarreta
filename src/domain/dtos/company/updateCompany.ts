export class updateCompanyDto {

    constructor(
        public id: number,
        public name: string,
        public alias: string,
        public nit: string,
        public db: string,
        public ipdb: string,
        public isActive: boolean,
        public createAt: Date,
        public updateAt: Date
    ){}

    get values(){

        const returnObj: {[key: string]:any} ={}
        if(this.id) returnObj.id = this.id;
        if(this.name) returnObj.name = this.name;
        if(this.alias) returnObj.alias = this.alias;
        if(this.nit) returnObj.nit = this.nit;
        if(this.db) returnObj.db = this.db;
        if(this.ipdb) returnObj.ipdb = this.ipdb;
        if(this.isActive) returnObj.isActive = this.isActive;
        if(this.isActive) returnObj.createAt = this.createAt;
        if(this.isActive) returnObj.update_at = this.updateAt;

        return returnObj;
    }

    static create (props: {[key:string]: any }): [string?, updateCompanyDto?]{

        const {
            id,
            name,
            alias,
            nit,
            db,
            ipdb,
            isActive,
            createAt,
            updateAt

        } = props

        let newUpdateAt = new Date();
        props.update_at = newUpdateAt;

        console.log(props);
        if(!id || isNaN( Number(id))){
            return ['id no  es un numero valido.']
        }

        return [undefined, new updateCompanyDto(
            id,name,alias,nit,db,ipdb,isActive,createAt,updateAt)];
        }
}