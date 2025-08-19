export class Pedido {
    id: number;
    ciudadId: number;
    deudorId: number;
    tiendaId: number;
    usuarioId?: number | null;
    estadoId: number;
    comentario?: string | null;
    comentarioDisplay?: string | null;
    creadoEl: Date;
    fechaOrden: Date;
    fechaOrdenDisplay?: Date | null;
    actualizadoEl: Date;
    isActive: boolean;

    docEntry?: number | null;
    docNum?: number | null;

    nombreCiudad?: string;
    nombreTienda?: string;
    nombreDeu?: string;
    nombreCorrelativo?: string;
    nombreUsuario?: string;
    apellidoUsuario?: string;

    constructor({
        id,
        ciudadId,
        deudorId,
        tiendaId,
        usuarioId = null,
        estadoId,
        comentario,
        comentarioDisplay,
        creadoEl,
        fechaOrden,
        fechaOrdenDisplay,
        actualizadoEl,
        nombreCiudad,
        nombreTienda,
        nombreDeu,
        nombreCorrelativo,
        nombreUsuario,
        apellidoUsuario,
        isActive,
        docEntry = null,
        docNum = null,

    }: Partial<Pedido>) {
        if (
            id === undefined || ciudadId === undefined || deudorId === undefined || tiendaId === undefined
            || estadoId === undefined || comentario === undefined || creadoEl === undefined
            || fechaOrden === undefined || actualizadoEl === undefined || isActive === undefined
        ) {
            throw new Error("Faltan algunos campos requeridos");
        }

        this.id = id;
        this.ciudadId = ciudadId;
        this.deudorId = deudorId;
        this.tiendaId = tiendaId;
        this.usuarioId = usuarioId;
        this.estadoId = estadoId;
        this.comentario = comentario;
        this.comentarioDisplay = comentarioDisplay;
        this.creadoEl = creadoEl;
        this.fechaOrden = fechaOrden;
        this.fechaOrdenDisplay = fechaOrdenDisplay;
        this.actualizadoEl = actualizadoEl;
        this.nombreCiudad = nombreCiudad;
        this.nombreTienda = nombreTienda;
        this.nombreDeu = nombreDeu;
        this.nombreCorrelativo = nombreCorrelativo;
        this.nombreUsuario = nombreUsuario;
        this.apellidoUsuario = apellidoUsuario;
        this.isActive = isActive;
        this.docEntry = docEntry;
        this.docNum = docNum;
    }

    static fromObject(object: { [key: string]: any }): Pedido {
        const {
            id,
            ciudadId,
            deudorId,
            tiendaId,
            usuarioId,
            comentario,
            comentarioDisplay,
            estadoId,
            creadoEl,
            fechaOrden,
            fechaOrdenDisplay,
            actualizadoEl,
            nombreCiudad,
            nombreTienda,
            nombreDeu,
            nombreCorrelativo,
            nombreUsuario,
            apellidoUsuario,
            isActive,
            docEntry,
            docNum,
        } = object;

        return new Pedido({
            id,
            ciudadId,
            deudorId,
            tiendaId,
            usuarioId: usuarioId ?? null,
            estadoId,
            comentario,
            comentarioDisplay,
            creadoEl,
            fechaOrden,
            fechaOrdenDisplay,
            actualizadoEl,
            nombreCiudad,
            nombreTienda,
            nombreDeu,
            nombreCorrelativo,
            nombreUsuario,
            apellidoUsuario,
            isActive,
            docEntry,
            docNum,
        });
    }
}
