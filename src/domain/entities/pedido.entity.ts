
export class Pedido {
    id: number;
    ciudadId: number;
    deudorId: number;
    tiendaId: number;
    usuarioId?: number | null; 
    estadoId: number;
    // isActive?: boolean;
    creadoEl: Date;
    fechaOrden: Date;
    actualizadoEl: Date;
    

    // No necesitamos los objetos completos, sino solo los nombres
    nombreCiudad?: string;
    nombreTienda?: string;
    nombreDeu?: string;
    nombreCorrelativo?: string;
    nombreUsuario?: string;

    constructor({
        id,
        ciudadId,
        deudorId,
        tiendaId,
        usuarioId = null, 
        estadoId,
        // isActive,
        creadoEl,
        fechaOrden,
        actualizadoEl,
        nombreCiudad,
        nombreTienda,
        nombreDeu,
        nombreCorrelativo,
        nombreUsuario
    }: Partial<Pedido>) {
        if (
            id === undefined || ciudadId === undefined || deudorId === undefined || tiendaId === undefined || estadoId === undefined
            || creadoEl === undefined || fechaOrden === undefined || actualizadoEl === undefined
        ) {
            throw new Error("Faltan algunos campos requeridos");
        }

        this.id = id;
        this.ciudadId = ciudadId;
        this.deudorId = deudorId;
        this.tiendaId = tiendaId;
        this.usuarioId = usuarioId;
        this.estadoId = estadoId;
        // this.isActive = isActive;
        this.creadoEl = creadoEl;
        this.fechaOrden = fechaOrden;
        this.actualizadoEl = actualizadoEl;
        this.nombreCiudad = nombreCiudad;
        this.nombreTienda = nombreTienda;
        this.nombreDeu = nombreDeu;
        this.nombreCorrelativo = nombreCorrelativo;
        this.nombreUsuario = nombreUsuario;
    }

    static fromObject(object: { [key: string]: any }): Pedido {
        const {
            id,
            ciudadId,
            deudorId,
            tiendaId,
            usuarioId,
            estadoId,
            // isActive,
            creadoEl,
            fechaOrden,
            actualizadoEl,
            nombreCiudad,
            nombreTienda,
            nombreDeu,
            nombreCorrelativo,
            nombreUsuario,
        } = object;

        return new Pedido({
            id,
            ciudadId,
            deudorId,
            tiendaId,
            usuarioId: usuarioId ?? null,
            estadoId,
            // isActive,
            creadoEl,
            fechaOrden,
            actualizadoEl,
            nombreCiudad,
            nombreTienda,
            nombreDeu,
            nombreCorrelativo,
            nombreUsuario,
        });
    }
}
