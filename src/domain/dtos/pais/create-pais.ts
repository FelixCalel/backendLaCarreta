export class CreatePaisDto {
    constructor(
        public nombre: string,
        public isActive: boolean,
        public createdAt: Date,
        public updatedAt: Date
    ){}

    static create(props: { [key: string]: any }): [string?, CreatePaisDto?] {
        let errores: string[] = [];
    
        if (!props.nombre) {
            errores.push('El nombre es obligatorio.');
        }
    
        if (errores.length > 0) {
            return [errores.join(', '), undefined];
        }
    
        // Asegúrate de convertir las fechas de string a Date
        const { nombre, isActive } = props;
        // const createdAt = new Date(props.createdAt);
        // const updatedAt = new Date(props.updatedAt);
        const createdAt = new Date();
        const updatedAt = new Date();
    
        if (isNaN(createdAt.getTime()) || isNaN(updatedAt.getTime())) {
            errores.push('Las fechas proporcionadas NO son válidas.');
            return [errores.join(', '), undefined];
        }
    
        return [undefined, new CreatePaisDto(
            nombre, isActive, createdAt, updatedAt
        )];
    }
    

    toPlainObject() {
        return {
            nombre: this.nombre,
            isActive: this.isActive,
            createAt: this.createdAt,
            updateAt: this.updatedAt
        };
    }
}
