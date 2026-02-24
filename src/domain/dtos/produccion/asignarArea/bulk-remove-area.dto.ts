import { BulkAssignAreaDto } from "./bulk-assign-area.dto";

export class BulkRemoveAreaDto {
    private constructor(
        public readonly id_area: number,
        public readonly update_by: number,
        public readonly empaque?: string,
        public readonly marca?: string,
        public readonly tipo?: string,
        public readonly grupo?: string,
        public readonly subgrupo?: string,
    ) { }

    static create(object: { [key: string]: any }): [string?, BulkRemoveAreaDto?] {
        const { id_area, update_by, empaque, marca, tipo, grupo, subgrupo } = object;

        if (!id_area || isNaN(Number(id_area))) return ['id_area debe ser un número válido'];
        if (!update_by || isNaN(Number(update_by))) return ['update_by debe ser un número válido'];

        if (!empaque && !marca && !tipo && !grupo && !subgrupo) {
            return ['Se debe proporcionar al menos una clasificación para quitar masivamente'];
        }

        return [undefined, new BulkRemoveAreaDto(
            Number(id_area),
            Number(update_by),
            empaque,
            marca,
            tipo,
            grupo,
            subgrupo
        )];
    }
}
