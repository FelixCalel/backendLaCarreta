import { Ciudad } from "./ciudad.entity";
import { DetalleOrden } from "./DetalleOrden.entity";
import { Deudor } from "./deu.entity";
import { Tienda } from "./tienda.entity";
import { TipoEstado } from "./TipoEstado.entity";
import { Usuario } from "./usuarios.entity";


export class Pedido {
    id: number;
    ciudadId: number;
    deudorId: number;
    tiendaId: number;
    usuarioId?: number | null; 
    estadoId: number;
    creadoEl: Date;
    fechaOrden: Date;
    actualizadoEl: Date;

    ciudad?: Ciudad;
    deudor?: Deudor;
    tienda?: Tienda;
    usuario?: Usuario;
    tipoEstado?: TipoEstado;
    detallesPedido?: DetalleOrden[];

    constructor({
        id,
        ciudadId,
        deudorId,
        tiendaId,
        usuarioId = null, 
        estadoId,
        creadoEl,
        fechaOrden,
        actualizadoEl,
        ciudad,
        deudor,
        tienda,
        usuario,
        tipoEstado,
        detallesPedido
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
        this.creadoEl = creadoEl;
        this.fechaOrden = fechaOrden;
        this.actualizadoEl = actualizadoEl;
        this.ciudad = ciudad;
        this.deudor = deudor;
        this.tienda = tienda;
        this.usuario = usuario;
        this.tipoEstado = tipoEstado;
        this.detallesPedido = detallesPedido;
    }

    static fromObject(object: { [key: string]: any }): Pedido {
        const {
            id,
            ciudadId,
            deudorId,
            tiendaId,
            usuarioId,
            estadoId,
            creadoEl,
            fechaOrden,
            actualizadoEl,
            ciudad,
            deudor,
            tienda,
            usuario,
            tipoEstado,
            detallesPedido
        } = object;

        return new Pedido({
            id,
            ciudadId,
            deudorId,
            tiendaId,
            usuarioId: usuarioId ?? null,
            estadoId,
            creadoEl,
            fechaOrden,
            actualizadoEl,
            ciudad,
            deudor,
            tienda,
            usuario,
            tipoEstado,
            detallesPedido
        });
    }
}
