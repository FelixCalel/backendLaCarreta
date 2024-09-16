export class DeleteDetalleOrdenDto {
    constructor(public id: number) {}

    static create(props: { [key: string]: any }): [string?, DeleteDetalleOrdenDto?] {
        if (!props.id) {
            return ['El ID del detalle de la orden es obligatorio.', undefined];
        }

        return [undefined, new DeleteDetalleOrdenDto(props.id)];
    }
}
