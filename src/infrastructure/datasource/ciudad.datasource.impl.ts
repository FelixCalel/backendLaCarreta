
import { UpdateCiudadDto } from "../../domain/dtos/ciudad/update.ciudad";
import { Ciudad } from "../../domain/entities/ciudad.entity";
import { CustomError } from "../../domain/errors/custom.error";
import { prisma } from "../../data/postgres";
import { FindOneCiudadDto } from "../../domain/dtos/ciudad/buscar-ciudad";
import { CreateCiudadDto } from "../../domain/dtos/ciudad/create-ciuad";
import { CiudadDatasource } from "../../domain/datasources/ciudad.datasource";

export class CiudadDataSourceImpl implements CiudadDatasource {

    async create(createCiudadDto: CreateCiudadDto): Promise<Ciudad> {
        try {
            const { nombre } = createCiudadDto;
            const dataExist = await prisma.ciudad.findFirst({ where: { nombre } });
    
            if (dataExist) {
                throw CustomError.badRequest("La Ciudad ya existe");
            }
            console.log('paisId:', createCiudadDto.paisId);

            const pais = await prisma.pais.findUnique({
                where: { id: createCiudadDto.paisId }
              });
              console.log(pais);
              
            console.log('Datos recibidos:', createCiudadDto);

            const newDoc = await prisma.ciudad.create({ data: {
                paisId: createCiudadDto.paisId,
                nombre: createCiudadDto.nombre,
                estaActivo: createCiudadDto.estaActivo,
                creadoEl: createCiudadDto.creadoEl,
                actualizadoEl: createCiudadDto.actualizadoEl
            }});
            console.log('Ciudad creada exitosamente');
            return Ciudad.fromObject(newDoc);
        } catch (error) {
            if (error instanceof CustomError) {
                console.error(error.message);
            } else {
                console.error('Error al crear la Ciudad:', error);
            }
            throw error;
        }
    }
    
    async updatedById(updateCiudadDto: UpdateCiudadDto): Promise<Ciudad> {
        const { id, nombre, estaActivo } = updateCiudadDto;
    
        const cleanUpdateData: any = {};
        Object.keys(updateCiudadDto).forEach(key => {
            const keyTyped = key as keyof typeof updateCiudadDto;
            if (updateCiudadDto[keyTyped] !== undefined) {
                cleanUpdateData[keyTyped] = updateCiudadDto[keyTyped];
            }
        });
    
        if (nombre !== undefined) {
            const duplicate = await prisma.ciudad.findFirst({
                where: {
                    AND: [
                        { id: { not: id } },
                        { nombre },
                        { estaActivo: true }
                    ]
                }
            });
    
            if (duplicate) {
                throw CustomError.badRequest('Ya existe un registro con los mismos datos activos');
            }
        }
    
        const updatedDoc = await prisma.ciudad.update({
            where: { id },
            data: cleanUpdateData,
        });
    
        return Ciudad.fromObject(updatedDoc);
    }
    
    async getAll(): Promise<Ciudad[]> {
        const ciudadDB = await prisma.ciudad.findMany();
        return ciudadDB.map(data => Ciudad.fromObject(data));
    }
    
    async getById(id: number): Promise<Ciudad> {  // Cambiado para aceptar un number
        const getOneData = await prisma.ciudad.findFirst({ where: { id, estaActivo: true } });
    
        if (getOneData?.estaActivo === false) throw CustomError.badRequest('Datos no disponibles revisar documentos en la DB');
        if (!getOneData) throw CustomError.badRequest('Datos no encontrados o no existen en la db :C');
    
        return Ciudad.fromObject(getOneData);
    }
    
    
    async delete(id: number): Promise<void> {
        await prisma.ciudad.delete({ where: { id } });
        console.log('Ciudad eliminada exitosamente');
    }
    
}
