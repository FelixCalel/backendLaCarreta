import { Pedido } from "../../domain/entities/pedido.entity";
import { CustomError } from "../../domain/errors/custom.error";
import { prisma } from "../../data/postgres";
import { CreatePedidosDto } from "../../domain/dtos/Pedidos/create-pedido";
import { PedidosDatasource } from "../../domain/datasources/pedidos.datasource";
import { UpdatePedidosDto } from "../../domain/dtos/Pedidos/update.pedidos";
import { Prisma, TipoNotificacion } from "@prisma/client";
import { WssService } from "../../presentation/services/wss.service";
import { NotificacionService } from "../../presentation/services/notificacion.service";


export class PedidosDataSourceImpl implements PedidosDatasource {
    async create(createPedidosDto: CreatePedidosDto): Promise<Pedido> {
        try {
            const newDoc = await prisma.pedido.create({
                data: {
                    ciudadId: createPedidosDto.ciudadId,
                    deudorId: createPedidosDto.deudorId,
                    tiendaId: createPedidosDto.tiendaId,
                    usuarioId: createPedidosDto.usuarioId,
                    estadoId: createPedidosDto.estadoId,
                    comentario: createPedidosDto.comentario ?? "",
                    comentarioDisplay: createPedidosDto.comentarioDisplay ?? null,
                    creadoEl: new Date(),
                    fechaOrden: createPedidosDto.fechaOrden ?? new Date(),
                    fechaOrdenDisplay: createPedidosDto.fechaOrdenDisplay ?? new Date(),
                    actualizadoEl: new Date(),
                    createdBy: createPedidosDto.createdBy,
                }
            });

            console.log('Pedido creado exitosamente:', newDoc);

            try {
                const notificacionService = new NotificacionService();

                if (newDoc.usuarioId) {
                    const titulo = `Pedido #${newDoc.id} Pendiente`;
                    const mensaje = `Tu pedido ha sido creado y está pendiente de aprobación.`;

                    const notificacion = await notificacionService.crearNotificacion({
                        usuarioId: newDoc.usuarioId,
                        titulo,
                        mensaje,
                        tipo: TipoNotificacion.WARNING,
                        data: { pedidoId: newDoc.id, estadoId: newDoc.estadoId },
                        pedidoId: newDoc.id
                    });

                    WssService.instance.sendMessage('notification', {
                        id: notificacion.id,
                        usuarioId: newDoc.usuarioId,
                        titulo,
                        mensaje,
                        tipo: TipoNotificacion.WARNING,
                        pedidoId: newDoc.id,
                        estadoId: newDoc.estadoId,
                        tiendaId: newDoc.tiendaId,
                        creadoEl: notificacion.creadoEl,
                        data: { pedidoId: newDoc.id, estadoId: newDoc.estadoId }
                    });
                }

                const tienda = await prisma.tienda.findUnique({
                    where: { id: newDoc.tiendaId },
                    select: { rutaId: true }
                });

                if (tienda && tienda.rutaId) {
                    const vendedores = await prisma.usuario.findMany({
                        where: {
                            OR: [
                                { roleId: 2, rutas: { some: { id: tienda.rutaId } } },
                                { roleId: 3 },
                                { roleId: 1 }
                            ]
                        }
                    });

                    for (const vendedor of vendedores) {
                        if (vendedor.id === newDoc.usuarioId && vendedor.roleId !== 3) continue;

                        const isDisplay = vendedor.roleId === 2;
                        const isVentas = vendedor.roleId === 3;

                        const titulo = isVentas
                            ? `Nuevo pedido Entrante #${newDoc.id}`
                            : isDisplay
                                ? `Pedido #${newDoc.id} Pendiente`
                                : `Nuevo pedido Entrante #${newDoc.id}`;
                        const mensaje = isVentas
                            ? `Ha ingresado un nuevo pedido de un usuario.`
                            : isDisplay
                                ? `Tienes un pedido pendiente de gestión.`
                                : `Se ha creado un nuevo pedido que requiere atención.`;
                        const tipo = isVentas
                            ? TipoNotificacion.INFO
                            : isDisplay
                                ? TipoNotificacion.WARNING
                                : TipoNotificacion.INFO;

                        const notificacion = await notificacionService.crearNotificacion({
                            usuarioId: vendedor.id,
                            titulo,
                            mensaje,
                            tipo,
                            data: {
                                pedidoId: newDoc.id,
                                estadoId: newDoc.estadoId,
                                rutaId: tienda.rutaId,
                                notificationKind: isVentas ? "NEW_ORDER" : "ORDER_STATUS"
                            },
                            pedidoId: newDoc.id
                        });

                        WssService.instance.sendMessage('notification', {
                            id: notificacion.id,
                            usuarioId: vendedor.id,
                            titulo,
                            mensaje,
                            tipo,
                            pedidoId: newDoc.id,
                            estadoId: newDoc.estadoId,
                            rutaId: tienda.rutaId,
                            creadoEl: notificacion.creadoEl,
                            notificationKind: isVentas ? "NEW_ORDER" : "ORDER_STATUS",
                            data: {
                                pedidoId: newDoc.id,
                                rutaId: tienda.rutaId,
                                notificationKind: isVentas ? "NEW_ORDER" : "ORDER_STATUS"
                            }
                        });
                    }
                }
            } catch (error) {
                console.error("Error enviando notificación al crear pedido:", error);
            }

            return Pedido.fromObject(newDoc);

        } catch (error) {
            if (error instanceof CustomError) {
                console.error(`CustomError: ${error.message}`);
                throw error;
            } else if (error instanceof Error) {
                console.error(`Error: ${error.message}`);
                throw CustomError.internalServer('Error inesperado al crear el pedido.');
            } else {
                console.error('Error desconocido:', error);
                throw CustomError.internalServer('Error desconocido al crear el pedido.');
            }
        }
    }


    async getAll(): Promise<Pedido[]> {
        const pedidosDB = await prisma.pedido.findMany({
            include: {
                ciudad: {
                    select: { nombre: true },
                },
                deudor: {
                    select: {
                        correlativo: true,
                        nombre: true,
                    }
                },
                tienda: {
                    select: { nombre: true },
                },
                usuario: {
                    select: {
                        nombre: true,
                        apellido: true,
                    },
                }
            },
            orderBy: { creadoEl: 'desc' },
            take: 20,
        });

        return pedidosDB.map(data => Pedido.fromObject({
            ...data,
            nombreCiudad: data.ciudad?.nombre,
            nombreDeu: data.deudor?.nombre,
            nombreTienda: data.tienda?.nombre,
            nombreCorrelativo: data.deudor.correlativo,
            nombreUsuario: data.usuario?.nombre,
            apellidoUsuario: data.usuario?.apellido,
        }));
    }

    async getByEstadoId(estadoId: number, page: number = 1, limit: number = 10): Promise<{ data: Pedido[], total: number }> {
        const targetEstados = estadoId === 5 ? [5, 6] : [estadoId];

        const [total, pedidosDB] = await Promise.all([
            prisma.pedido.count({ where: { estadoId: { in: targetEstados } } }),
            prisma.pedido.findMany({
                where: { estadoId: { in: targetEstados } },
                include: {
                    ciudad: { select: { nombre: true } },
                    deudor: { select: { nombre: true, correlativo: true } },
                    tienda: { select: { nombre: true } },
                    usuario: { select: { nombre: true, apellido: true } }
                },
                orderBy: { creadoEl: 'desc' },
                take: limit,
                skip: (page - 1) * limit
            })
        ]);

        const data = pedidosDB.map(data => Pedido.fromObject({
            ...data,
            nombreCiudad: data.ciudad?.nombre,
            nombreDeu: data.deudor?.nombre,
            nombreTienda: data.tienda?.nombre,
            nombreCorrelativo: data.deudor.correlativo,
            nombreUsuario: data.usuario?.nombre,
            apellidoUsuario: data.usuario?.apellido,
        }));

        return { data, total };
    }


    async getById(id: number): Promise<Pedido> {
        const getOneData = await prisma.pedido.findFirst({
            where: { id, },
            include: {
                ciudad: { select: { nombre: true } },
                deudor: { select: { nombre: true } },
                tienda: { select: { nombre: true } }
            }
        });

        if (!getOneData) throw CustomError.badRequest('Pedido no encontrado o no existe en la DB');

        console.log("Pedido obtenido desde la base de datos:", getOneData);

        return Pedido.fromObject(getOneData);
    }


    async delete(id: number): Promise<void> {
        const notifications = await prisma.notificacion.findMany({
            where: {
                OR: [
                    { pedidoId: id },
                    { data: { path: ['pedidoId'], equals: id } }
                ]
            }
        });

        await prisma.notificacion.deleteMany({
            where: {
                OR: [
                    { pedidoId: id },
                    { data: { path: ['pedidoId'], equals: id } }
                ]
            }
        });

        for (const notif of notifications) {
            WssService.instance.sendMessage('notification-deleted', {
                id: notif.id,
                usuarioId: notif.usuarioId,
                pedidoId: id
            });
        }

        await prisma.pedido.delete({ where: { id } });
        console.log('Pedido y sus notificaciones eliminados exitosamente');
    }


    async updateFecha(updatePedidosDto: UpdatePedidosDto): Promise<Pedido> {
        const {
            id,
            fechaOrden,
            fechaOrdenDisplay,
            comentario,
            comentarioDisplay,
        } = updatePedidosDto;

        const parseFechaDDMMYYYY = (valor: string, campo: string): Date => {
            const [dia, mes, anio] = valor.split('/').map(Number);
            if (!dia || !mes || !anio) {
                throw new CustomError(
                    400,
                    `Formato de fecha inválido para ${campo}. Use dd/MM/yyyy`,
                );
            }
            return new Date(anio, mes - 1, dia);
        };

        const data: Prisma.PedidoUpdateInput = {};

        if (fechaOrden !== undefined) {
            if (typeof fechaOrden !== 'string') {
                throw new CustomError(
                    400,
                    'fechaOrden debe ser una cadena con formato dd/MM/yyyy',
                );
            }
            data.fechaOrden = parseFechaDDMMYYYY(fechaOrden, 'fechaOrden');
        }

        if (fechaOrdenDisplay !== undefined) {
            if (typeof fechaOrdenDisplay !== 'string') {
                throw new CustomError(
                    400,
                    'fechaOrdenDisplay debe ser una cadena con formato dd/MM/yyyy',
                );
            }
            data.fechaOrdenDisplay = parseFechaDDMMYYYY(
                fechaOrdenDisplay,
                'fechaOrdenDisplay',
            );
        }

        if (comentario !== undefined) data.comentario = comentario;
        if (comentarioDisplay !== undefined) data.comentarioDisplay = comentarioDisplay;
        if (updatePedidosDto.updatedBy) (data as any).updatedBy = updatePedidosDto.updatedBy;

        if (Object.keys(data).length === 0) {
            throw new CustomError(
                400,
                'No se enviaron campos válidos para actualizar en updateFecha()',
            );
        }

        const updatedDoc = await prisma.pedido.update({
            where: { id },
            data,
        });

        return Pedido.fromObject(updatedDoc);
    }


    async updatedById(updatePedidosDto: UpdatePedidosDto): Promise<Pedido> {
        const { id } = updatePedidosDto;

        const cleanUpdateData: any = {};
        Object.keys(updatePedidosDto).forEach((key) => {
            const value = updatePedidosDto[key as keyof typeof updatePedidosDto];

            if (value === undefined) return;

            if (
                (key === 'comentarioDisplay' || key === 'fechaOrdenDisplay') &&
                typeof value === 'string' &&
                value.trim() === ''
            ) {
                return;
            }

            if (key === 'fechaOrdenDisplay' && typeof value === 'string') {
                cleanUpdateData[key] = new Date(value + 'T00:00:00');
            } else {
                cleanUpdateData[key] = value;
            }
        });

        if (cleanUpdateData.estadoId === 3 || cleanUpdateData.estadoId === 4) {
            cleanUpdateData.fechaOrden = new Date();

            if (typeof cleanUpdateData.comentario !== 'string' || !cleanUpdateData.comentario.trim()) {
                cleanUpdateData.comentario = cleanUpdateData.estadoId === 3
                    ? 'Pedido aprobado'
                    : 'Pedido cancelado';
            }
        }

        const updatedDoc = await prisma.pedido.update({
            where: { id },
            data: cleanUpdateData,
        });

        if (cleanUpdateData.estadoId) {
            try {
                const notificacionService = new NotificacionService();

                WssService.instance.sendMessage('on-order-status-changed', {
                    pedidoId: updatedDoc.id,
                    estadoId: updatedDoc.estadoId,
                    deudorId: updatedDoc.deudorId,
                    tiendaId: updatedDoc.tiendaId
                });

                let titulo = `Actualización de pedido #${updatedDoc.id}`;
                let mensaje = `El estado de tu pedido ha cambiado.`;
                let tipo: TipoNotificacion = TipoNotificacion.INFO;

                switch (updatedDoc.estadoId) {
                    case 2:
                        titulo = `Pedido #${updatedDoc.id} Pendiente`;
                        mensaje = `El pedido está pendiente de aprobación.`;
                        tipo = TipoNotificacion.WARNING;
                        break;
                    case 3:
                        titulo = `Pedido #${updatedDoc.id} Aprobado`;
                        mensaje = `El pedido ha sido aprobado exitosamente.`;
                        tipo = TipoNotificacion.SUCCESS;
                        break;
                    case 4:
                        titulo = `Pedido #${updatedDoc.id} Cancelado`;
                        mensaje = `El pedido ha sido cancelado.`;
                        tipo = TipoNotificacion.ERROR;
                        break;
                    case 5:
                    case 6:
                        titulo = `Pedido #${updatedDoc.id} Exportado`;
                        mensaje = `El pedido ha sido exportado a SAP.`;
                        tipo = TipoNotificacion.INFO;
                        break;
                }

                if (updatedDoc.usuarioId) {
                    const existingNotifs = await prisma.notificacion.findMany({
                        where: { usuarioId: updatedDoc.usuarioId, pedidoId: updatedDoc.id },
                        orderBy: { creadoEl: 'desc' }
                    });

                    let notificacion;
                    if (existingNotifs.length > 0) {
                        notificacion = await prisma.notificacion.update({
                            where: { id: existingNotifs[0].id },
                            data: {
                                titulo,
                                mensaje,
                                tipo,
                                leido: false,
                                creadoEl: new Date(),
                                data: { pedidoId: updatedDoc.id, estadoId: updatedDoc.estadoId }
                            }
                        });

                        if (existingNotifs.length > 1) {
                            const idsToDelete = existingNotifs.slice(1).map(n => n.id);
                            await prisma.notificacion.deleteMany({
                                where: { id: { in: idsToDelete } }
                            });
                        }
                    } else {
                        notificacion = await notificacionService.crearNotificacion({
                            usuarioId: updatedDoc.usuarioId,
                            titulo,
                            mensaje,
                            tipo,
                            data: { pedidoId: updatedDoc.id, estadoId: updatedDoc.estadoId },
                            pedidoId: updatedDoc.id
                        });
                    }

                    WssService.instance.sendMessage('notification', {
                        id: notificacion.id,
                        usuarioId: updatedDoc.usuarioId,
                        titulo,
                        mensaje,
                        tipo,
                        pedidoId: updatedDoc.id,
                        estadoId: updatedDoc.estadoId,
                        creadoEl: notificacion.creadoEl,
                        tiendaId: updatedDoc.tiendaId,
                        data: { pedidoId: updatedDoc.id, tiendaId: updatedDoc.tiendaId }
                    });
                }

                if (updatedDoc.estadoId === 2) {
                    const tienda = await prisma.tienda.findUnique({
                        where: { id: updatedDoc.tiendaId },
                        select: { rutaId: true }
                    });

                    if (tienda && tienda.rutaId) {
                        const vendedores = await prisma.usuario.findMany({
                            where: {
                                OR: [
                                    { roleId: 2, rutas: { some: { id: tienda.rutaId } } },
                                    { roleId: 3 },
                                    { roleId: 1 }
                                ]
                            }
                        });

                        for (const vendedor of vendedores) {
                            if (vendedor.id === updatedDoc.usuarioId && vendedor.roleId !== 3) continue;

                            const isDisplay = vendedor.roleId === 2;
                            const isVentas = vendedor.roleId === 3;

                            let tituloNotif = titulo;
                            let mensajeNotif = mensaje;
                            let tipoNotif = tipo;
                            let notificationKind = "ORDER_STATUS";

                            if (isVentas) {
                                tituloNotif = `Nuevo pedido Entrante #${updatedDoc.id}`;
                                mensajeNotif = `Ha ingresado un nuevo pedido de un usuario.`;
                                tipoNotif = TipoNotificacion.INFO;
                                notificationKind = "NEW_ORDER";
                            } else if (isDisplay) {
                                tituloNotif = `Pedido #${updatedDoc.id} Pendiente`;
                                mensajeNotif = `Tienes un pedido pendiente de gestión.`;
                                tipoNotif = TipoNotificacion.WARNING;
                            }

                            const existingNotifs = await prisma.notificacion.findMany({
                                where: { usuarioId: vendedor.id, pedidoId: updatedDoc.id },
                                orderBy: { creadoEl: 'desc' }
                            });

                            let notificacion;
                            if (existingNotifs.length > 0) {
                                notificacion = await prisma.notificacion.update({
                                    where: { id: existingNotifs[0].id },
                                    data: {
                                        titulo: tituloNotif,
                                        mensaje: mensajeNotif,
                                        tipo: tipoNotif,
                                        leido: false,
                                        creadoEl: new Date(),
                                        data: {
                                            pedidoId: updatedDoc.id,
                                            estadoId: updatedDoc.estadoId,
                                            rutaId: tienda.rutaId,
                                            notificationKind
                                        }
                                    }
                                });

                                if (existingNotifs.length > 1) {
                                    const idsToDelete = existingNotifs.slice(1).map(n => n.id);
                                    await prisma.notificacion.deleteMany({
                                        where: { id: { in: idsToDelete } }
                                    });
                                }
                            } else {
                                notificacion = await notificacionService.crearNotificacion({
                                    usuarioId: vendedor.id,
                                    titulo: tituloNotif,
                                    mensaje: mensajeNotif,
                                    tipo: tipoNotif,
                                    data: {
                                        pedidoId: updatedDoc.id,
                                        estadoId: updatedDoc.estadoId,
                                        rutaId: tienda.rutaId,
                                        notificationKind
                                    },
                                    pedidoId: updatedDoc.id
                                });
                            }

                            WssService.instance.sendMessage('notification', {
                                id: notificacion.id,
                                usuarioId: vendedor.id,
                                titulo: notificacion.titulo,
                                mensaje: notificacion.mensaje,
                                tipo: notificacion.tipo,
                                pedidoId: updatedDoc.id,
                                estadoId: updatedDoc.estadoId,
                                rutaId: tienda.rutaId,
                                creadoEl: notificacion.creadoEl,
                                notificationKind,
                                data: {
                                    pedidoId: updatedDoc.id,
                                    estadoId: updatedDoc.estadoId,
                                    rutaId: tienda.rutaId,
                                    notificationKind
                                }
                            });
                        }
                    }
                } else {
                    const tienda = await prisma.tienda.findUnique({
                        where: { id: updatedDoc.tiendaId },
                        select: { rutaId: true }
                    });

                    if (tienda && tienda.rutaId) {
                        const vendedores = await prisma.usuario.findMany({
                            where: {
                                OR: [
                                    { roleId: 2, rutas: { some: { id: tienda.rutaId } } },
                                    { roleId: 1 }
                                ]
                            }
                        });

                        let titulo = `Pedido #${updatedDoc.id} Actualizado`;
                        let mensaje = `El estado del pedido ha cambiado.`;
                        let tipo: TipoNotificacion = TipoNotificacion.INFO;

                        if (updatedDoc.estadoId === 3) {
                            titulo = `Pedido #${updatedDoc.id} Aprobado`;
                            mensaje = `El pedido ha sido aprobado.`;
                            tipo = TipoNotificacion.SUCCESS;
                        } else if (updatedDoc.estadoId === 4) {
                            titulo = `Pedido #${updatedDoc.id} Cancelado`;
                            mensaje = `El pedido ha sido cancelado.`;
                            tipo = TipoNotificacion.ERROR;
                        } else if (updatedDoc.estadoId === 5 || updatedDoc.estadoId === 6) {
                            titulo = `Pedido #${updatedDoc.id} Exportado`;
                            mensaje = `El pedido ha sido exportado.`;
                            tipo = TipoNotificacion.SUCCESS;
                        }

                        for (const vendedor of vendedores) {
                            if (vendedor.id === updatedDoc.usuarioId) continue;

                            const existingNotifs = await prisma.notificacion.findMany({
                                where: { usuarioId: vendedor.id, pedidoId: updatedDoc.id },
                                orderBy: { creadoEl: 'desc' }
                            });

                            let notificacion;
                            if (existingNotifs.length > 0) {
                                notificacion = await prisma.notificacion.update({
                                    where: { id: existingNotifs[0].id },
                                    data: {
                                        titulo,
                                        mensaje,
                                        tipo,
                                        leido: false,
                                        creadoEl: new Date(),
                                        data: { pedidoId: updatedDoc.id, estadoId: updatedDoc.estadoId }
                                    }
                                });

                                if (existingNotifs.length > 1) {
                                    const idsToDelete = existingNotifs.slice(1).map(n => n.id);
                                    await prisma.notificacion.deleteMany({
                                        where: { id: { in: idsToDelete } }
                                    });
                                }
                            } else {
                                notificacion = await notificacionService.crearNotificacion({
                                    usuarioId: vendedor.id,
                                    titulo,
                                    mensaje,
                                    tipo,
                                    data: { pedidoId: updatedDoc.id, estadoId: updatedDoc.estadoId },
                                    pedidoId: updatedDoc.id
                                });
                            }

                            WssService.instance.sendMessage('notification', {
                                id: notificacion.id,
                                usuarioId: vendedor.id,
                                titulo: notificacion.titulo,
                                mensaje: notificacion.mensaje,
                                tipo: notificacion.tipo,
                                pedidoId: updatedDoc.id,
                                estadoId: updatedDoc.estadoId,
                                creadoEl: notificacion.creadoEl,
                                data: { pedidoId: updatedDoc.id, rutaId: tienda.rutaId }
                            });
                        }
                    }
                }
            } catch (error) {
                console.error("Error enviando notificación:", error);
            }
        }

        return Pedido.fromObject(updatedDoc);
    }
    async getHistoryByUser(userId: number, roleId: number, status?: number, page: number = 1, limit: number = 200, filters?: any): Promise<{ data: Pedido[], total: number }> {
        let whereClause: any = {};

        if (roleId === 1 || roleId === 3) {
            whereClause = {
                OR: [
                    { usuarioId: userId },
                    {
                        tienda: {
                            ruta: {
                                usuarios: {
                                    some: { id: userId }
                                }
                            }
                        }
                    }
                ]
            };
            whereClause = {};
        } else {
            whereClause = {
                OR: [
                    { usuarioId: userId },
                    {
                        tienda: {
                            ruta: {
                                usuarios: {
                                    some: { id: userId }
                                }
                            }
                        }
                    }
                ]
            };
        }

        if (status !== undefined && status !== null) {
            if (status === 5) {
                whereClause.estadoId = { in: [5, 6] };
            } else {
                whereClause.estadoId = status;
            }
        } else {
            whereClause.estadoId = { not: 1 };
        }

        if (filters) {
            if (filters.tienda) {
                whereClause.tienda = { nombre: { contains: filters.tienda.trim(), mode: 'insensitive' } };
            }
            if (filters.deudor) {
                whereClause.deudor = { nombre: { contains: filters.deudor.trim(), mode: 'insensitive' } };
            }
            if (filters.usuario) {
                whereClause.usuario = { nombre: { contains: filters.usuario.trim(), mode: 'insensitive' } };
            }
            if (filters.fechaInicio || filters.fechaFin) {
                whereClause.creadoEl = {};
                if (filters.fechaInicio) whereClause.creadoEl.gte = new Date(filters.fechaInicio);
                if (filters.fechaFin) {
                    const endDate = new Date(filters.fechaFin);
                    endDate.setHours(23, 59, 59, 999);
                    whereClause.creadoEl.lte = endDate;
                }
            }
        }

        const [total, pedidosDB] = await Promise.all([
            prisma.pedido.count({ where: whereClause }),
            prisma.pedido.findMany({
                where: whereClause,
                include: {
                    ciudad: { select: { nombre: true } },
                    deudor: { select: { nombre: true, correlativo: true } },
                    tienda: { select: { nombre: true } },
                    usuario: { select: { nombre: true, apellido: true } }
                },
                orderBy: { creadoEl: 'desc' },
                take: limit,
                skip: (page - 1) * limit
            })
        ]);
        return { total, data: this.mapToEntities(pedidosDB) };
    }

    async getHistoryFilters(userId: number, roleId: number): Promise<{ tiendas: string[], deudores: string[], usuarios: string[] }> {
        let whereClause: any = {};
        if (roleId === 1 || roleId === 3) {
            whereClause = {};
        } else {
            whereClause = {
                OR: [
                    { usuarioId: userId },
                    {
                        tienda: {
                            ruta: {
                                usuarios: {
                                    some: { id: userId }
                                }
                            }
                        }
                    }
                ]
            };
        }

        const [tiendas, deudores, usuarios] = await Promise.all([
            prisma.pedido.findMany({
                where: whereClause,
                select: { tienda: { select: { nombre: true } } },
                distinct: ['tiendaId']
            }),
            prisma.pedido.findMany({
                where: whereClause,
                select: { deudor: { select: { nombre: true } } },
                distinct: ['deudorId']
            }),
            prisma.pedido.findMany({
                where: whereClause,
                select: { usuario: { select: { nombre: true } } },
                distinct: ['usuarioId']
            })
        ]);

        return {
            tiendas: tiendas.map(t => t.tienda?.nombre || '').filter(Boolean).sort(),
            deudores: deudores.map(d => d.deudor?.nombre || '').filter(Boolean).sort(),
            usuarios: usuarios.map(u => u.usuario?.nombre?.trim() || '').filter(Boolean).sort()
        };
    }

    private mapToEntities(pedidosDB: any[]): Pedido[] {
        return pedidosDB.map(data => Pedido.fromObject({
            ...data,
            nombreCiudad: data.ciudad?.nombre,
            nombreDeu: data.deudor?.nombre,
            nombreTienda: data.tienda?.nombre,
            nombreCorrelativo: data.deudor.correlativo,
            nombreUsuario: data.usuario?.nombre?.trim(),
            apellidoUsuario: data.usuario?.apellido?.trim(),
        }));
    }
}