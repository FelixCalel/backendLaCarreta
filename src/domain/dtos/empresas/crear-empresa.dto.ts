export class CreateEmpresaDto {
    constructor(
        public nombre: string,
        public alias: string,
        public baseDatos: string,
        public ipBaseDatos: string,
        public estaActivo: boolean,
        public serie: string,
        public paisId: number,
        public nit?: string,
    ) { }

    static create(props: { [key: string]: any }): [string?, CreateEmpresaDto?] {
        let errores: string[] = [];

        if (!props.nombre) errores.push('El nombre es obligatorio.');
        if (!props.alias) errores.push('El alias es obligatorio.');
        if (!props.baseDatos) errores.push('La base de datos es obligatoria.');
        if (!props.ipBaseDatos) errores.push('La IP de la base de datos es obligatoria.');
        if (!props.serie) errores.push('La Serie es obligatoria.');
        if (!props.paisId) errores.push('El ID del país es obligatorio.');
        if (errores.length > 0) {
            return [errores.join(', '), undefined];
        }
        const { nombre, alias, baseDatos, ipBaseDatos, estaActivo, serie, paisId, } = props;

        return [undefined, new CreateEmpresaDto(nombre, alias, baseDatos, ipBaseDatos, estaActivo, serie, paisId)];
    }

    toPlainObject() {
        return {
            nombre: this.nombre,
            alias: this.alias,
            baseDatos: this.baseDatos,
            ipBaseDatos: this.ipBaseDatos,
            serie: this.serie,
            estaActivo: this.estaActivo,
            paisId: this.paisId,
        };
    }
}
