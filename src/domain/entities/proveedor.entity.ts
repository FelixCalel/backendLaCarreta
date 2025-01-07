

export class Proveedor {
    public id: number;
    public nombre: string;
    public estaActivo: string;
    public creadoEl: Date;

    constructor({
        id,
        nombre,
        estaActivo,
        creadoEl,
    }: Partial<Proveedor>) {
        this.id = id!;
        this.nombre = nombre!;
        this.estaActivo = estaActivo!;
        this.creadoEl = creadoEl!;

    }

    public static fromObject(object: { [key: string]: any }): Proveedor {
        const {
            id,
            nombre,
            estaActivo,
            creadoEl,
        } = object;

        return new Proveedor({
            id,
            nombre,
            estaActivo,
            creadoEl,
        });
    }
}
