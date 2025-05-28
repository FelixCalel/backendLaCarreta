export class CreatePaisDto {
    constructor(
        public nombre: string,
        public dialCode: string,
        public estaActivo: boolean,
        public creadoEl: Date,
        public actualizadoEl: Date
    ) { }

    static create(props: { [key: string]: any }): [string?, CreatePaisDto?] {
        let errores: string[] = [];

        if (!props.nombre) {
            errores.push('El nombre es obligatorio.');
        }

        if (errores.length > 0) {
            return [errores.join(', '), undefined];
        }

        const { nombre, dialCode, estaActivo } = props;
        const creadoEl = new Date();
        const actualizadoEl = new Date();

        return [undefined, new CreatePaisDto(
            nombre, dialCode, estaActivo, creadoEl, actualizadoEl
        )];
    }

    toPlainObject() {
        return {
            nombre: this.nombre,
            dialCode: this.dialCode,
            estaActivo: this.estaActivo,
            creadoEl: this.creadoEl,
            actualizadoEl: this.actualizadoEl
        };
    }
}
