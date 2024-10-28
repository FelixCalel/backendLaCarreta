export class Item {

    constructor(
        public id: number,
        public nombre: string,
        public codigo: string,
        public codigoAlmacen: string,
        public imagenPrincipal: string,
        public cantidadDisponible: number,
        public congelado: boolean,
        public esInventario: boolean,
        public estaActivo: boolean,
        public categoriaId: number,
        public preciosEnItems: number,
        public creadoEl: Date,
        public actualizadoEl: Date,
        public descripciones?: string[],
        public detallesPedido?: string[],
        public empresaId?: number,
    ) {}

    static fromObject(
        object: { [key: string]: any }
    ) {
        const {
            id,
            nombre,
            codigo,
            codigoAlmacen,
            imagenPrincipal,
            cantidadDisponible,
            congelado,
            esInventario,
            estaActivo,
            categoriaId,
            preciosEnItems,
            creadoEl,
            actualizadoEl,
            descripciones,
            detallesPedido,
            empresaId,
        } = object;

        return new Item(
            id,
            nombre,
            codigo,
            codigoAlmacen,
            imagenPrincipal,
            cantidadDisponible,
            congelado,
            esInventario,
            estaActivo,
            categoriaId,
            preciosEnItems,
            creadoEl,
            actualizadoEl,
            descripciones,
            detallesPedido,
            empresaId,
        );
    }
}
