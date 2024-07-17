export class UpdateCompanyDto {

    constructor(
        public id: number,
        public name: string,
        public alias: string,
        public nit: string,
        public db: string,
        public ipdb: string,
        public isActive: boolean,
        public createdAt: Date,
        public updatedAt: Date
    ){}

    get values() {
        const returnObj: { [key: string]: any } = {}
        if (this.id) returnObj.id = this.id;
        if (this.name) returnObj.name = this.name;
        if (this.alias) returnObj.alias = this.alias;
        if (this.nit) returnObj.nit = this.nit;
        if (this.db) returnObj.db = this.db;
        if (this.ipdb) returnObj.ipdb = this.ipdb;
        if (this.isActive !== undefined) returnObj.isActive = this.isActive;
        if (this.createdAt) returnObj.createdAt = this.createdAt;
        if (this.updatedAt) returnObj.updatedAt = this.updatedAt;

        return returnObj;
    }
    
    static create(props: { [key: string]: any }): [string?, UpdateCompanyDto?] {
        const {
            id,
            name,
            alias,
            nit,
            db,
            ipdb,
            isActive,
            createdAt,
            updatedAt
        } = props

        let newUpdatedAt = new Date();
        props.updatedAt = newUpdatedAt;

        console.log(props);
        if (!id || isNaN(Number(id))) {
            return ['id no es un número válido.']
        }

        return [undefined, new UpdateCompanyDto(
            id, name, alias, nit, db, ipdb, isActive, createdAt, updatedAt)];
    }
}
