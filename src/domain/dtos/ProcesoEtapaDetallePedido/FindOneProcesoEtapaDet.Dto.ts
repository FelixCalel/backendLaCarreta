export class FindOneProcesoEtapaDetDto {
    constructor(public id: number) { }

    static findOne(p: Record<string, any>): [string?, FindOneProcesoEtapaDetDto?] {
        if (!p.id || isNaN(+p.id)) return ["El id es obligatorio y numérico", undefined];
        return [undefined, new FindOneProcesoEtapaDetDto(+p.id)];
    }
}