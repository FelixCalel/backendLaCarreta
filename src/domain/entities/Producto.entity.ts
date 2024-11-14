
export class Producto {
    id: number;
    categoriaId?: number | null; 
    nombre: string;
    codigo: string;
    codigoAlmacen: string;
    imagenPrincipal?: string | null; 
    cantidadDisponible: number;
    congelado: boolean;
    itemInventario: boolean;
    estaActivo: boolean;
    creadoEl: Date;
    actualizadoEl: Date;
    empresaId?: number;

    constructor({
        id,
        categoriaId = null,
        nombre,
        codigo,
        codigoAlmacen,
        imagenPrincipal = null,
        cantidadDisponible,
        congelado,
        itemInventario,
        estaActivo,
        creadoEl,
        actualizadoEl,
        empresaId,

    }: Partial<Producto>) {
        if (
            id === undefined || nombre === undefined || codigo === undefined || codigoAlmacen === undefined
            || cantidadDisponible === undefined || congelado === undefined || itemInventario === undefined 
            || estaActivo === undefined || creadoEl === undefined || actualizadoEl === undefined
        ) {
            throw new Error("Faltan algunos campos requeridos");
        }

        this.id = id;
        this.categoriaId = categoriaId;
        this.nombre = nombre;
        this.codigo = codigo;
        this.codigoAlmacen = codigoAlmacen;
        this.imagenPrincipal = imagenPrincipal;
        this.cantidadDisponible = cantidadDisponible;
        this.congelado = congelado;
        this.itemInventario = itemInventario;
        this.estaActivo = estaActivo;
        this.creadoEl = creadoEl;
        this.actualizadoEl = actualizadoEl;
        this.empresaId = empresaId;
    }

    static fromObject(object: { [key: string]: any }): Producto {
        const {
            id,
            categoriaId,
            nombre,
            codigo,
            codigoAlmacen,
            imagenPrincipal,
            cantidadDisponible,
            congelado,
            itemInventario,
            estaActivo,
            creadoEl,
            actualizadoEl,
            empresaId,
        } = object;

        return new Producto({
            id,
            categoriaId: categoriaId ?? null,
            nombre,
            codigo,
            codigoAlmacen,
            imagenPrincipal: imagenPrincipal ?? null,
            cantidadDisponible,
            congelado,
            itemInventario,
            estaActivo,
            creadoEl,
            actualizadoEl,
            empresaId,
        });
    }
}
