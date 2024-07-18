export class Company {
    
    id: number;
    name: string;
    alias: string;
    nit: string;
    db: string;
    ipdb: string;
    isActive: boolean;
    createAt: Date;
    updateAt: Date;
   
    constructor({ id, name, alias, nit, db, ipdb, isActive, createAt, updateAt }: Partial<Company>) {
        this.id = id!;
        this.name = name!;
        this.alias = alias!;
        this.nit = nit!;
        this.db = db!;
        this.ipdb = ipdb!;
        this.isActive = isActive!;
        this.createAt = createAt!;
        this.updateAt = updateAt!;
    }
   
    static fromJson(json: Partial<Company>): Company {
        return new Company(json);
    }
   
    public static fromObject(object: { [key: string]: any }): Company {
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
        } = object;
   
        return new Company({ id, name, alias, nit, db, ipdb, isActive, createAt, updateAt });
    }
}
