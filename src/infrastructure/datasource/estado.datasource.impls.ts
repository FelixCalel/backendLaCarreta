// import { EstadoDatasource } from "../../domain/datasources/estado.datasource";
// import { CreateEstadoDto } from "../../domain/dtos/estado/crear.estado.dto";
// import { UpdateEstadoDto } from "../../domain/dtos/estado/actualizar.estado.dto";
// import { Estado } from "../../domain/entities/estado.entity";
// import { CustomError } from "../../domain/errors/custom.error";
// import { prisma } from "../../data/postgres";

// export class EstadoDataSourceImpl implements EstadoDatasource {

//     async create(createEstadoDto: CreateEstadoDto): Promise<Estado> {
//         try {
//             const { nombre } = createEstadoDto;
//             const dataExist = await prisma.estado.findFirst({ where: { nombre } });
    
//             if (dataExist) {
//                 throw CustomError.badRequest("El Estado ya existe");
//             }
    
//             const newDoc = await prisma.estado.create({ data: {
//                 nombre: createEstadoDto.nombre,
//                 estaActivo: createEstadoDto.estaActivo,
//                 creadoEl: createEstadoDto.creadoEl,
//                 actualizadoEl: createEstadoDto.actualizadoEl
//             }});
//             console.log('Estado creado exitosamente');
//             return Estado.fromObject(newDoc);
//         } catch (error) {
//             if (error instanceof CustomError) {
//                 console.error(error.message);
//             } else {
//                 console.error('Error al crear el Estado:', error);
//             }
//             throw error;
//         }
//     }
    
//     async updatedById(updateEstadoDto: UpdateEstadoDto): Promise<Estado> {
//         const { id, nombre, estaActivo } = updateEstadoDto;
    
//         const cleanUpdateData: any = {};
//         Object.keys(updateEstadoDto).forEach(key => {
//             const keyTyped = key as keyof typeof updateEstadoDto;
//             if (updateEstadoDto[keyTyped] !== undefined) {
//                 cleanUpdateData[keyTyped] = updateEstadoDto[keyTyped];
//             }
//         });
    
//         if (nombre !== undefined) {
//             const duplicate = await prisma.estado.findFirst({
//                 where: {
//                     AND: [
//                         { id: { not: id } },
//                         { nombre },
//                         { estaActivo: true }
//                     ]
//                 }
//             });
    
//             if (duplicate) {
//                 throw CustomError.badRequest('Ya existe un registro con los mismos datos activos');
//             }
//         }
    
//         const updatedDoc = await prisma.estado.update({
//             where: { id },
//             data: cleanUpdateData,
//         });
    
//         return Estado.fromObject(updatedDoc);
//     }
    
//     async getAll(): Promise<Estado[]> {
//         const estadosDB = await prisma.estado.findMany();
//         return estadosDB.map(data => Estado.fromObject(data));
//     }
    
//     async getById(id: number): Promise<Estado | null> {
//         const getOneData = await prisma.estado.findFirst({ where: { id, estaActivo: true } });
    
//         if (!getOneData) throw CustomError.badRequest('Estado no encontrado o no existe en la DB');
    
//         return Estado.fromObject(getOneData);
//     }
    
//     async delete(id: number): Promise<void> {
//         await prisma.estado.delete({ where: { id } });
//         console.log('Estado eliminado exitosamente');
//     }
// }
