export class UpdatePaisDto {

    constructor(
        public id: number,
        public nombre?: string,
        public isActive?: boolean,
        public createdAt?: Date,
        public updatedAt?: Date
    ) { }

    get values() {
        const returnObj: { [key: string]: any } = {}
        if (this.id) returnObj.id = this.id;
        if (this.nombre) returnObj.nombre = this.nombre;
        if (this.isActive !== undefined) returnObj.isActive = this.isActive;
        if (this.createdAt) returnObj.createdAt = this.createdAt;
        if (this.updatedAt) returnObj.updatedAt = this.updatedAt;

        return returnObj;
    }

    static create(props: { [key: string]: any }): [string?, UpdatePaisDto?] {
        const {
            id,
            nombre,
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

        return [undefined, new UpdatePaisDto(
            id, nombre, isActive, createdAt, updatedAt)];
    }
}
