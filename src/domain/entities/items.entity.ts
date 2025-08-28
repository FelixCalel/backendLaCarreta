interface DeudorInfo {
    id: number;
    correlativo: string;
    nombre: string;
}

export class Item {

    public readonly id: number;
    public readonly nombre: string;
    public readonly codigo: string;
    public readonly codigoAlmacen: string;
    public readonly cantidadDisponible: number;
    public readonly congelado: boolean;
    public readonly itemInventario: boolean;
    public readonly estaActivo: boolean;
    public readonly marca: string | null;
    public readonly tipo: string | null;
    public readonly empaque: string | null;
    public readonly grupo: string | null;
    public readonly subgrupo: string | null;
    public readonly creadoEl: Date;
    public readonly actualizadoEl: Date;
    public readonly empresaId: number | null;

    public readonly deudores: DeudorInfo[];

    constructor(props: {
        id: number;
        nombre: string;
        codigo: string;
        codigoAlmacen: string;
        cantidadDisponible: number;
        congelado: boolean;
        itemInventario: boolean;
        estaActivo: boolean;
        marca: string | null;
        tipo: string | null;
        empaque: string | null;
        grupo: string | null;
        subgrupo: string | null;
        creadoEl: Date;
        actualizadoEl: Date;
        empresaId: number | null;
        deudores: DeudorInfo[];
    }) {
        this.id = props.id;
        this.nombre = props.nombre;
        this.codigo = props.codigo;
        this.codigoAlmacen = props.codigoAlmacen;
        this.cantidadDisponible = props.cantidadDisponible;
        this.congelado = props.congelado;
        this.itemInventario = props.itemInventario;
        this.estaActivo = props.estaActivo;
        this.marca = props.marca;
        this.tipo = props.tipo;
        this.empaque = props.empaque;
        this.grupo = props.grupo;
        this.subgrupo = props.subgrupo;
        this.creadoEl = props.creadoEl;
        this.actualizadoEl = props.actualizadoEl;
        this.empresaId = props.empresaId;
        this.deudores = props.deudores || [];
    }

    public static fromObject(object: { [key: string]: any }): Item {
        const {
            id, nombre, codigo, codigoAlmacen, cantidadDisponible, congelado,
            itemInventario, estaActivo, marca, tipo, empaque, grupo, subgrupo,
            creadoEl, actualizadoEl, empresaId,
            deudores = [],
        } = object;

        if (!id) throw new Error('Id is required');
        if (!nombre) throw new Error('nombre is required');

        const mapped: DeudorInfo[] = Array.isArray(deudores)
            ? deudores
                .map((link: any) => link?.deudor)
                .filter(Boolean)
                .map((d: any) => ({ id: d.id, correlativo: d.correlativo, nombre: d.nombre }))
            : [];

        return new Item({
            id, nombre, codigo, codigoAlmacen, cantidadDisponible, congelado,
            itemInventario, estaActivo, marca, tipo, empaque, grupo, subgrupo,
            creadoEl, actualizadoEl, empresaId,
            deudores: mapped,
        });
    }
}