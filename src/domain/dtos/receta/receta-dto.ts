// src/domain/dtos/receta/receta-dto.ts
export class PedidoRecetaDTO {
    private constructor(
        public item: string,
        public descripcion: string,
        public cantidad_base: number,
        public cantidad_requerida: number,
        public nombre_unidad: string,
        public idAlmacen: number,
    ) { }

    static create(p: Record<string, unknown>): [string, PedidoRecetaDTO?] {
        const err: string[] = [];
        const req = (k: string) => (p[k] == null ? err.push(`"${k}" es obligatorio`) : undefined);

        req('item'); req('descripcion');
        req('cantidad_base'); req('cantidad_requerida');
        req('nombre_unidad'); req('idAlmacen');

        if (err.length) return [err.join(', ')];
        return [
            'SUCCESS',
            new PedidoRecetaDTO(
                String(p.item),
                String(p.descripcion),
                Number(p.cantidad_base),
                Number(p.cantidad_requerida),
                String(p.nombre_unidad),
                Number(p.idAlmacen),
            ),
        ];
    }
}
