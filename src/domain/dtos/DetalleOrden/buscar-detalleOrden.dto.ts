export class FindOneDetalleOrdenDto {
    constructor(public readonly id: number) {}

    static findOne(props: { [key: string]: any }): [string?, FindOneDetalleOrdenDto?] {
        const { id } = props;
        if (!id) return ['El ID es requerido', undefined];
        if (isNaN(Number(id))) return ['El ID debe ser un número', undefined];
        return [undefined, new FindOneDetalleOrdenDto(Number(id))];
    }
}
