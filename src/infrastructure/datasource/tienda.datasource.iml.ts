import { Tienda } from "../../domain/entities/tienda.entity";
import { CustomError } from "../../domain/errors/custom.error";
import { prisma } from "../../data/postgres";
import { Prisma } from "@prisma/client";
import { CreateTiendaDto } from "../../domain/dtos/tienda/crear-tienda.dto";
import { UpdateTiendaDto } from "../../domain/dtos/tienda/update-tienda.dto";
import { TiendaDatasource } from "../../domain/datasources/tienda.datasource";

export class TiendaDataSourceImpl implements TiendaDatasource {

    private getPrismaCode(error: unknown): string | undefined {
        if (!error || typeof error !== 'object') return undefined;
        const maybeCode = (error as { code?: unknown }).code;
        return typeof maybeCode === 'string' ? maybeCode : undefined;
    }

    private isIdUniqueConstraintError(error: unknown): boolean {
        if (this.getPrismaCode(error) !== 'P2002') return false;

        const maybeError = error as { meta?: { target?: unknown } };
        const target = maybeError.meta?.target;
        const normalizedTarget = Array.isArray(target)
            ? target.map(String)
            : (typeof target === 'string' ? [target] : []);

        if (normalizedTarget.some((item) => item.toLowerCase().includes('id'))) {
            return true;
        }

        if (error instanceof Error && /\(`id`\)|\bid\b/i.test(error.message)) {
            return true;
        }

        return false;
    }

    private async syncTiendaIdSequence(): Promise<void> {
        await prisma.$executeRawUnsafe(`
            SELECT setval(
                pg_get_serial_sequence('catalogo.tiendas', 'id'),
                COALESCE((SELECT MAX(id) FROM catalogo.tiendas), 0) + 1,
                false
            );
        `);
    }

    async create(createTiendaDto: CreateTiendaDto): Promise<Tienda> {
        try {
            const existingTienda = await prisma.tienda.findFirst({
                where: {
                    nombre: createTiendaDto.nombre
                }
            });

            if (existingTienda) {
                throw CustomError.badRequest(`La tienda con el nombre ${createTiendaDto.nombre} ya existe. Por favor, elige un nombre diferente.`);
            }

            const ciudad = await prisma.ciudad.findUnique({
                where: { id: createTiendaDto.ciudadId },
                include: {
                    pais: {
                        include: {
                            empresas: true,
                        }
                    }
                }
            });

            if (!ciudad || !ciudad.pais || ciudad.pais.empresas.length === 0) {
                throw CustomError.badRequest('La ciudad seleccionada no está vinculada a ninguna empresa.');
            }

            const empresa = ciudad.pais.empresas[0];

            if (!empresa) {
                throw CustomError.badRequest('No se pudo identificar una empresa para la ciudad seleccionada.');
            }

            const descuentoNormalizado = parseFloat(Number(createTiendaDto.descuento ?? 0).toFixed(2));
            const payload = {
                nombre: createTiendaDto.nombre,
                descuento: descuentoNormalizado,
                estaActivo: createTiendaDto.estaActivo,
                ciudadId: createTiendaDto.ciudadId,
                rutaId: createTiendaDto.rutaId,
                zona: createTiendaDto.zona,
                deudorId: createTiendaDto.deudorId,
                usuarioCreadoPorId: createTiendaDto.usuarioCreadoPorId,
                creadoEl: new Date(),
                actualizadoEl: new Date(),
            };

            let newDoc;
            for (let intento = 0; intento < 3; intento++) {
                try {
                    newDoc = await prisma.tienda.create({
                        data: payload
                    });
                    break;
                } catch (error) {
                    if (!this.isIdUniqueConstraintError(error)) {
                        throw error;
                    }

                    await this.syncTiendaIdSequence();

                    if (intento === 2) {
                        throw CustomError.conflict('No se pudo crear la tienda por conflicto de ID en base de datos.');
                    }
                }
            }

            if (!newDoc) {
                throw CustomError.internalServer('No se pudo crear la tienda.');
            }

            console.log('Tienda creada exitosamente:', newDoc);
            return Tienda.fromObject({ ...newDoc, ciudad });

        } catch (error) {
            if (error instanceof CustomError) {
                console.error(`CustomError: ${error.message}`);
                throw error;
            } else if (this.getPrismaCode(error) === 'P2002') {
                throw CustomError.conflict('No se pudo crear la tienda por conflicto de llave unica. Intenta nuevamente.');
            } else if (error instanceof Error) {
                console.error(`Error: ${error.message}`);
                throw CustomError.internalServer('Error inesperado al crear la tienda.');
            } else {
                console.error('Error desconocido:', error);
                throw CustomError.internalServer('Error desconocido al crear la tienda.');
            }
        }
    }


    async updatedById(updateTiendaDto: UpdateTiendaDto): Promise<Tienda> {
        const { id } = updateTiendaDto;

        const cleanUpdateData: Record<string, any> = {
            ...updateTiendaDto.values,
            actualizadoEl: new Date(),
        };

        delete cleanUpdateData.id;

        if (Object.keys(cleanUpdateData).length === 0) {
            throw CustomError.badRequest('No hay campos para actualizar.');
        }

        const updatedDoc = await prisma.tienda.update({
            where: { id },
            data: cleanUpdateData,
            include: { ciudad: true }
        });

        return Tienda.fromObject(updatedDoc);
    }

    async getAll(): Promise<Tienda[]> {
        const tiendaDB = await prisma.tienda.findMany({
            include: {
                ciudad: { include: { pais: { include: { empresas: true } } } },
                ruta: true,
                deudor: { select: { correlativo: true, nombre: true } },
            },
            orderBy: { creadoEl: 'desc' },
        });

        return tiendaDB.map(data => Tienda.fromObject(data));
    }




    async getById(id: number): Promise<Tienda> {
        const getOneData = await prisma.tienda.findFirst({
            where: { id, estaActivo: true },
            include: { ciudad: true }
        });

        if (getOneData?.estaActivo === false) throw CustomError.badRequest('Datos no disponibles revisar documentos en la DB');
        if (!getOneData) throw CustomError.badRequest('Datos no encontrados o no existen en la DB');

        return Tienda.fromObject(getOneData);
    }

    async delete(id: number): Promise<void> {
        try {
            await prisma.tienda.delete({ where: { id } });
            console.log('Tienda eliminada exitosamente');
        } catch (error) {
            const prismaCode = this.getPrismaCode(error);

            if (prismaCode === 'P2025') {
                throw CustomError.notFound(`La tienda con id ${id} no existe.`);
            }

            if (prismaCode === 'P2003') {
                await prisma.tienda.update({
                    where: { id },
                    data: {
                        estaActivo: false,
                        actualizadoEl: new Date(),
                    }
                });

                console.log('La tienda tiene relaciones activas; se marco como inactiva.');
                return;
            }

            throw error;
        }
    }

    async getByRuta(rutaId: number): Promise<Tienda[]> {
        try {
            const tiendas = await prisma.tienda.findMany({
                where: { rutaId },
                include: {
                    ciudad: true,
                    ruta: true,
                    deudor: {
                        select: {
                            correlativo: true,
                            nombre: true,
                        },
                    },
                },
            });
            return tiendas.map(data => Tienda.fromObject(data));
        } catch (error) {
            console.error('Error al obtener tiendas por ruta:', error);
            throw CustomError.internalServer('Error al obtener tiendas por ruta.');
        }
    }

    async getByPais(paisId: number): Promise<Tienda[]> {
        try {
            const ciudades = await prisma.ciudad.findMany({
                where: { paisId },
                select: { id: true },
            });

            const ciudadIds = ciudades.map(ciudad => ciudad.id);

            const tiendas = await prisma.tienda.findMany({
                where: { ciudadId: { in: ciudadIds } },
                include: {
                    ciudad: true,
                    ruta: true,
                    deudor: {
                        select: {
                            correlativo: true,
                            nombre: true,
                        },
                    },
                },
            });

            return tiendas.map(data => Tienda.fromObject(data));
        } catch (error) {
            console.error('Error al obtener tiendas por país:', error);
            throw CustomError.internalServer('Error al obtener tiendas por país.');
        }
    }
}
