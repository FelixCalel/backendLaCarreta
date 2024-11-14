export class TipoEstado {
    id: number;
    nombre: string;
    descripcion?: string | null;  // Es opcional
    pedidos?: any[];  // Aquí puedes relacionar la entidad Pedido si es necesario

    constructor({
        id,
        nombre,
        descripcion = null,  // Valor opcional
        pedidos
    }: Partial<TipoEstado>) {
        
        // Validación de campos obligatorios
        if (id === undefined || nombre === undefined) {
            throw new Error("Faltan algunos campos requeridos");
        }

        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.pedidos = pedidos;
    }

    static fromObject(object: { [key: string]: any }): TipoEstado {
        const {
            id,
            nombre,
            descripcion,
            pedidos
        } = object;

        return new TipoEstado({
            id,
            nombre,
            descripcion: descripcion ?? null,  // Aceptar null
            pedidos
        });
    }
}
