import { TipoNotificacion } from "@prisma/client";
import { prisma } from "../../data/postgres";
import { CustomError } from "../../domain/errors/custom.error";

interface CreateNotificationDto {
    usuarioId: number;
    titulo: string;
    mensaje: string;
    tipo?: TipoNotificacion;
    data?: any;
    pedidoId?: number;
}

export class NotificacionService {
    constructor() { }

    public async crearNotificacion(dto: CreateNotificationDto) {
        try {
            const notificacion = await prisma.notificacion.create({
                data: {
                    usuarioId: dto.usuarioId,
                    titulo: dto.titulo,
                    mensaje: dto.mensaje,
                    tipo: dto.tipo || TipoNotificacion.INFO,
                    data: dto.data || {},
                    pedidoId: dto.pedidoId,
                },
            });
            return notificacion;
        } catch (error) {
            console.error("Error al crear notificación:", error);
            throw CustomError.internalServer("Error al crear la notificación");
        }
    }

    public async obtenerNotificaciones(usuarioId: number) {
        try {
            const notificaciones = await prisma.notificacion.findMany({
                where: { usuarioId },
                orderBy: { creadoEl: "desc" },
                take: 50,
            });
            return notificaciones;
        } catch (error) {
            console.error("Error al obtener notificaciones:", error);
            throw CustomError.internalServer("Error al obtener las notificaciones");
        }
    }

    public async marcarComoLeida(id: number) {
        try {
            const notificacion = await prisma.notificacion.update({
                where: { id },
                data: { leido: true },
            });
            return notificacion;
        } catch (error) {
            console.error("Error al marcar notificación como leída:", error);
            throw CustomError.internalServer("Error al actualizar la notificación");
        }
    }

    public async marcarTodasComoLeidas(usuarioId: number) {
        try {
            await prisma.notificacion.updateMany({
                where: { usuarioId, leido: false },
                data: { leido: true },
            });
            return { message: "Todas las notificaciones marcadas como leídas" };
        } catch (error) {
            console.error("Error al marcar todas como leídas:", error);
            throw CustomError.internalServer("Error al actualizar las notificaciones");
        }
    }
}
