import { prisma } from "../../data/postgres"
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { CrearOpcionDto } from "../../domain/dtos/opciones/crear-opcion.dto";
import { ActualizarOpcionDto } from "../../domain/dtos/opciones/update-opcion.dto";
import { Opcion } from "../../domain/entities/opciones.entity";


export class OpcionDataSourceImpl implements OpcionDataSourceImpl {


    async crear(crearOpcionDto: CrearOpcionDto): Promise<Opcion> {

        try {
            const { id, ...data } = (crearOpcionDto as any) ?? {};

            const opcion = await prisma.opcion.create({
                data,
            })

            return Opcion.fromObject(opcion);

        } catch (error) {

            console.error(error);
            throw new Error(`No se pudo crear la opcion: ${error}`);

        }

    }

    public async update(dto: ActualizarOpcionDto): Promise<Opcion> {

        try {
            const updateopcion = await prisma.opcion.update({
                where: { id: dto.id },
                data: dto.values
            });

            return Opcion.fromObject(updateopcion);
        } catch (error) {
            if (error instanceof PrismaClientKnownRequestError) {
                if (error.code === 'P2025') {
                    console.error('Error: La opcion no fue encontrada.');
                } else {
                    console.error('Error de Prisma:', error.message);
                }
            } else {
                console.error('Error inesperado:', error);
            }
            throw error;
        }
    }


    async listar(): Promise<Opcion[]> {

        const opcionBD = await prisma.opcion.findMany();

        const datos = opcionBD.map((opcion: { [key: string]: any; }) => Opcion.fromObject(opcion));

        return datos;
    }
    async getId(id: number): Promise<Opcion> {

        const opcion = await prisma.opcion.findMany({

            where: {
                id
            }
        });
        return Opcion.fromObject(opcion);

    }

    async eliminar(id: number): Promise<void> {
        try {
            await prisma.opcion.delete({
                where: { id }
            });
        } catch (error) {
            const err = error as Error;
            throw new Error(`No se pudo eliminar la asignación con ID ${id}: ${err.message}`);
        }

    }

}