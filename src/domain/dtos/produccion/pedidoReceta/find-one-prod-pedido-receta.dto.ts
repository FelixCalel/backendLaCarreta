export class FindOneProdPedidoRecetaDto {
    constructor(public readonly id: number) { }

    static create(props: { id?: any }): [string?, FindOneProdPedidoRecetaDto?] {
        const { id } = props;
        if (id === undefined) return ['El ID es requerido'];
        if (isNaN(Number(id))) return ['El ID debe ser un número'];

        return [undefined, new FindOneProdPedidoRecetaDto(Number(id))];
    }
}
