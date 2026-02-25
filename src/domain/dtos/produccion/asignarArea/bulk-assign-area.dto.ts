export class BulkAssignAreaDto {
    private constructor(
        public readonly id_area: number,
        public readonly create_by: number,
        public readonly empaque?: string,
        public readonly marca?: string,
        public readonly tipo?: string,
        public readonly grupo?: string,
        public readonly subgrupo?: string,
    ) { }

    static create(object: { [key: string]: any }): [string?, BulkAssignAreaDto?] {
        const { id_area, create_by, empaque, marca, tipo, grupo, subgrupo } = object;

        if (id_area === undefined || id_area === null || isNaN(Number(id_area))) return ['id_area debe ser un número válido'];
        if (create_by === undefined || create_by === null || isNaN(Number(create_by))) return ['create_by debe ser un número válido'];

        if (!empaque && !marca && !tipo && !grupo && !subgrupo) {
            return ['Se debe proporcionar al menos una clasificación para la asignación masiva'];
        }

        return [undefined, new BulkAssignAreaDto(
            Number(id_area),
            Number(create_by),
            empaque,
            marca,
            tipo,
            grupo,
            subgrupo
        )];
    }
}
