export class FindOneProcesoEtapaDto {
    constructor(public id: number) { }

    static findOne(p: Record<string, any>): [string?, FindOneProcesoEtapaDto?] {
        if (!p.id || isNaN(+p.id)) return ["El id es obligatorio y numérico", undefined];
        return [undefined, new FindOneProcesoEtapaDto(+p.id)];
    }
}