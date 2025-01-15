export class FindOneComprasDto {
    constructor(public readonly id: number) {}

    static findOne(props: { [key: string]: any }): [string?, FindOneComprasDto?] {
        const { id } = props;

        if (!id) {
            return ['El ID es requerido', undefined];
        }

        if (isNaN(Number(id))) {
            return ['El ID debe ser un número', undefined];
        }

        return [undefined, new FindOneComprasDto(Number(id))];
    }
}
