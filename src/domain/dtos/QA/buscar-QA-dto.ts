export class FindOneQaPedidoDto {
    constructor(public readonly id: number) { }

    static findOne(props: { [key: string]: any }): [string?, FindOneQaPedidoDto?] {
        const { id } = props;

        if (id === undefined) return ['El ID es requerido', undefined];
        if (isNaN(Number(id))) return ['El ID debe ser un número', undefined];

        return [undefined, new FindOneQaPedidoDto(Number(id))];
    }
}
