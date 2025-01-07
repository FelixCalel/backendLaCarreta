export class DeleteProveedorDto {
    constructor(public id: number) {}

    static create(props: { [key: string]: any }): [string?, DeleteProveedorDto?] {
        if (!props.id) {
            return ['El ID del proveedor es obligatorio.', undefined];
        }

        return [undefined, new DeleteProveedorDto(props.id)];
    }
}
