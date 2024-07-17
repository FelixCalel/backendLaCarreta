export class CreateCompanyDto {
    constructor(
        public name: string,
        public alias: string,
        public nit: string,
        public db: string,
        public ipdb: string,
        public isActive: boolean,
        public createAt: Date,
        public updateAt: Date
    ){}

    static create(props: { [key: string]: any }): [string?, CreateCompanyDto?] {
        let errores: string[] = [];
    
        if (!props.name) {
            errores.push('El nombre es obligatorio.');
        }
    
        if (!props.alias) {
            errores.push('El alias es obligatorio.');
        }
    
        if (errores.length > 0) {
            return [errores.join(', '), undefined];
        }
    
        // Asegúrate de convertir las fechas de string a Date
        const { name, alias, nit, db, ipdb, isActive } = props;
        const createAt = new Date(props.createAt);
        const updateAt = new Date(props.updateAt);
    
        if (isNaN(createAt.getTime()) || isNaN(updateAt.getTime())) {
            errores.push('Las fechas proporcionadas son inválidas.');
            return [errores.join(', '), undefined];
        }
    
        return [undefined, new CreateCompanyDto(
            name, alias, nit, db, ipdb, isActive, createAt, updateAt
        )];
    }
    

    toPlainObject() {
        return {
            name: this.name,
            alias: this.alias,
            nit: this.nit,
            db: this.db,
            ipdb: this.ipdb,
            isActive: this.isActive,
            createAt: this.createAt,
            updateAt: this.updateAt
        };
    }
}
