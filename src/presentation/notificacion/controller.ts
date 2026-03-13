import { Request, Response } from "express";
import { NotificacionService } from "../services/notificacion.service";
import { CustomError } from "../../domain/errors/custom.error";

export class NotificacionController {
    constructor(private readonly notificacionService: NotificacionService) { }

    public obtenerNotificaciones = async (req: Request, res: Response) => {
        const usuarioId = parseInt((req as any).user.id);
        if (isNaN(usuarioId)) {
            return res.status(400).json({ message: "ID de usuario inválido" });
        }

        try {
            const notificaciones = await this.notificacionService.obtenerNotificaciones(usuarioId);
            res.json(notificaciones);
        } catch (error) {
            this.handleError(error, res);
        }
    };

    public marcarComoLeida = async (req: Request, res: Response) => {
        const id = parseInt(req.params.id);
        const usuarioId = parseInt((req as any).user.id);
        if (isNaN(id)) {
            return res.status(400).json({ message: "ID de notificación inválido" });
        }
        if (isNaN(usuarioId)) {
            return res.status(400).json({ message: "ID de usuario inválido" });
        }

        try {
            const notificacion = await this.notificacionService.marcarComoLeida(id, usuarioId);
            res.json(notificacion);
        } catch (error) {
            this.handleError(error, res);
        }
    };

    public marcarTodasComoLeidas = async (req: Request, res: Response) => {
        const usuarioId = parseInt((req as any).user.id);
        if (isNaN(usuarioId)) {
            return res.status(400).json({ message: "ID de usuario inválido" });
        }

        try {
            const result = await this.notificacionService.marcarTodasComoLeidas(usuarioId);
            res.json(result);
        } catch (error) {
            this.handleError(error, res);
        }
    };

    private handleError = (error: unknown, res: Response) => {
        if (error instanceof CustomError) {
            return res.status(error.statusCode).json({ error: error.message });
        }
        console.error(`${error}`);
        return res.status(500).json({ error: "Internal server error" });
    };
}
