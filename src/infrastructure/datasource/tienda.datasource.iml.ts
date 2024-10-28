import { Tienda } from "../../domain/entities/tienda.entity";
import { CustomError } from "../../domain/errors/custom.error";
import { prisma } from "../../data/postgres";
import { CreateTiendaDto } from "../../domain/dtos/tienda/crear-tienda.dto";
import { UpdateTiendaDto } from "../../domain/dtos/tienda/update-tienda.dto";
import { TiendaDatasource } from "../../domain/datasources/tienda.datasource";

export class TiendaDataSourceImpl implements TiendaDatasource {

    async create(createTiendaDto: CreateTiendaDto): Promise<Tienda> {
        try {
            // Verificar si ya existe una tienda con el mismo nombre
            const existingTienda = await prisma.tienda.findFirst({
                where: {
                    nombre: createTiendaDto.nombre
                }
            });
    
            if (existingTienda) {
                throw CustomError.badRequest(`La tienda con el nombre ${createTiendaDto.nombre} ya existe. Por favor, elige un nombre diferente.`);
            }
    
            // Validar que la ciudad pertenece a una empresa vinculada a través de un país
            const ciudad = await prisma.ciudad.findUnique({
                where: { id: createTiendaDto.ciudadId },
                include: {
                    pais: {
                        include: {
                            empresas: true,  // Incluimos las empresas vinculadas al país
                        }
                    }
                }
            });
    
            if (!ciudad || !ciudad.pais || ciudad.pais.empresas.length === 0) {
                throw CustomError.badRequest('La ciudad seleccionada no está vinculada a ninguna empresa.');
            }
    
            // Si hay varias empresas, deberías definir una lógica para elegir una
            const empresa = ciudad.pais.empresas[0];  // Selecciona la primera empresa (ajusta esto según tu lógica)
    
            if (!empresa) {
                throw CustomError.badRequest('No se pudo identificar una empresa para la ciudad seleccionada.');
            }
    
            // Asignar valores y crear la tienda
            createTiendaDto.descuento = parseFloat(createTiendaDto.descuento.toFixed(2));
    
            const newDoc = await prisma.tienda.create({
                data: {
                    nombre: createTiendaDto.nombre,
                    descuento: createTiendaDto.descuento ?? 0,
                    estaActivo: createTiendaDto.estaActivo,
                    ciudadId: createTiendaDto.ciudadId,
                    rutaId: createTiendaDto.rutaId,
                    deudorId: createTiendaDto.deudorId,
                    usuarioCreadoPorId: createTiendaDto.usuarioCreadoPorId,
                    creadoEl: new Date(),
                    actualizadoEl: new Date(),
                    zona: createTiendaDto.zona,
                    // Aquí podrías asignar el `empresaId` si fuera necesario
                    // empresaId: empresa.id
                }
            });
    
            console.log('Tienda creada exitosamente:', newDoc);
            return Tienda.fromObject(newDoc);
    
        } catch (error) {
            // Verificación del tipo de error
            if (error instanceof CustomError) {
                console.error(`CustomError: ${error.message}`);
                throw error;  // Re-lanzamos el error para manejarlo a nivel del controlador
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
        const { id, estaActivo, nombre, descuento, ciudadId, zona, rutaId, deudorId, usuarioActualizadoPorId } = updateTiendaDto;  // Campos según la entidad

        const cleanUpdateData: any = {};
        Object.keys(updateTiendaDto).forEach(key => {
            const keyTyped = key as keyof typeof updateTiendaDto;
            if (updateTiendaDto[keyTyped] !== undefined) {
                cleanUpdateData[keyTyped] = updateTiendaDto[keyTyped];
            }
        });

        console.log('Datos a actualizar en la DB:', cleanUpdateData);

        const updatedDoc = await prisma.tienda.update({
            where: { id },  // Actualiza por el id de la tienda
            data: cleanUpdateData,
        });

        return Tienda.fromObject(updatedDoc);
    }

    async getAll(): Promise<Tienda[]> {
        const tiendaDB = await prisma.tienda.findMany({
            include: {
                ciudad: {
                    include: {
                        pais: {
                            include: {
                                empresas: true, // Aquí corriges el nombre según tu relación real en el schema.prisma
                            },
                        },
                    },
                },
                ruta: true,
                deudor: {
                    select: {
                        correlativo: true,
                        nombre: true, 
                    },
                },
            },
            orderBy: { creadoEl: 'desc' },
            take: 10,
            skip: 0,
        });
        
        return tiendaDB.map(data => Tienda.fromObject(data));
    }
    
    

    async getById(id: number): Promise<Tienda> {
        const getOneData = await prisma.tienda.findFirst({ where: { id, estaActivo: true } });

        if (getOneData?.estaActivo === false) throw CustomError.badRequest('Datos no disponibles revisar documentos en la DB');
        if (!getOneData) throw CustomError.badRequest('Datos no encontrados o no existen en la DB');

        return Tienda.fromObject(getOneData);
    }

    async delete(id: number): Promise<void> {
        await prisma.tienda.delete({ where: { id } });
        console.log('Tienda eliminada exitosamente');
    }

        // Obtener tiendas por rutaId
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
    
        // Obtener tiendas por paisId (filtrando por ciudades del país)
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
