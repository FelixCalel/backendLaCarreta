


export class FindOneCompanyDto {
    constructor(public readonly id: number) {}

    static findOne(props: { [key: string]: any }): [string?, FindOneCompanyDto?] {
        const { id } = props;
        if (!id) return ['El ID es requerido', undefined];
        if (isNaN(Number(id))) return ['El ID debe ser un número', undefined];
        return [undefined, new FindOneCompanyDto(Number(id))];

    }
    
}
