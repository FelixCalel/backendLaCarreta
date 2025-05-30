export class UpdatePaisDto {

    constructor(
        public id: number,
        public nombre?: string,
        public dialCode?: string,
        public estaActivo?: boolean,
        public creadoEl?: Date,
        public actualizadoEl?: Date
    ) { }

    get values() {
        const returnObj: { [key: string]: any } = {}
        if (this.id) returnObj.id = this.id;
        if (this.nombre) returnObj.nombre = this.nombre;
        if (this.dialCode) returnObj.dialCode = this.dialCode;
        if (this.estaActivo !== undefined) returnObj.estaActivo = this.estaActivo;
        if (this.creadoEl) returnObj.creadoEl = this.creadoEl;
        if (this.actualizadoEl) returnObj.actualizadoEl = this.actualizadoEl;

        return returnObj;
    }

    static create(props: { [key: string]: any }): [string?, UpdatePaisDto?] {
        const {
            id,
            nombre,
            dialCode,
            estaActivo,
            creadoEl,
            actualizadoEl
        } = props

        let newUpdatedAt = new Date();
        props.actualizadoEl = newUpdatedAt;

        console.log(props);
        if (!id || isNaN(Number(id))) {
            return ['id no es un número válido.']
        }

        return [undefined, new UpdatePaisDto(
            id, nombre, dialCode, estaActivo, creadoEl, actualizadoEl)];
    }
}
