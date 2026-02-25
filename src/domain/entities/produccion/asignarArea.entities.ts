export class AsignacionArea {
    id: number;
    id_area: number;
    productoId: number;
    create_at: Date;
    update_at: Date;
    create_by: number;
    update_by?: number;
    state: boolean;
    productoNombre?: string;
    productoCodigo?: string;

    constructor({
        id,
        id_area,
        productoId,
        create_at = new Date(),
        update_at = new Date(),
        create_by,
        update_by,
        state = true,
        productoNombre,
        productoCodigo
    }: Partial<AsignacionArea>) {
        if (id === undefined) throw new Error("El campo 'id' es obligatorio.");
        if (id_area === undefined) throw new Error("El campo 'id_area' es obligatorio.");
        if (productoId === undefined) throw new Error("El campo 'productoId' es obligatorio.");
        if (create_by === undefined) throw new Error("El campo 'create_by' es obligatorio.");

        this.id = id;
        this.id_area = id_area;
        this.productoId = productoId;
        this.create_at = create_at;
        this.update_at = update_at;
        this.create_by = create_by;
        this.update_by = update_by;
        this.state = state;
        this.productoNombre = productoNombre;
        this.productoCodigo = productoCodigo;
    }

    static fromJson(json: Partial<AsignacionArea>): AsignacionArea {
        return new AsignacionArea(json);
    }

    static fromObject(object: { [key: string]: any }): AsignacionArea {
        return new AsignacionArea({
            id: object.id,
            id_area: object.id_area,
            productoId: object.productoId,
            create_at: object.create_at,
            update_at: object.update_at,
            create_by: object.create_by,
            update_by: object.update_by,
            state: object.state,
            productoNombre: object.producto?.nombre || object.productoNombre,
            productoCodigo: object.producto?.codigo || object.productoCodigo,
        });
    }
}