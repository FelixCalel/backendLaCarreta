import { prisma } from "../../data/postgres"
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { CrearOpcionDto } from "../../domain/dtos/opciones/crear-opcion.dto";
import { ActualizarOpcionDto } from "../../domain/dtos/opciones/update-opcion.dto";
import { Opcion } from "../../domain/entities/opciones.entity";


export class OpcionDataSourceImpl implements OpcionDataSourceImpl{


    async   crear(crearOpcionDto: CrearOpcionDto): Promise<Opcion> {
          
      try {
  
          const opcion = await prisma.opcion.create({
              data: crearOpcionDto as any,
           }) 
  
           console.log(opcion)
        
      return Opcion.fromObject(Opcion);       
          
      } catch (error) {
  
          console.error(error);
          throw new Error(`No se pudo crear la opcion: ${error}`);
          
      }
          
          
          
      }
  
      public async update(dto: ActualizarOpcionDto): Promise<Opcion> {
          console.log(dto.id);
      
          try {
              const updateopcion = await prisma.opcion.update({
                  where: { id: dto.id },
                  data: dto.values
              });
      
              console.log(updateopcion);
              return Opcion.fromObject(updateopcion);
          } catch (error) {
              if (error instanceof PrismaClientKnownRequestError) {
                  // Aquí puedes manejar errores específicos de Prisma. Por ejemplo:
                  if (error.code === 'P2025') {
                      // Manejar el error "Registro no encontrado"
                      console.error('Error: La opcion no fue encontrada.');
                  } else {
                      // Manejar otros errores de Prisma
                      console.error('Error de Prisma:', error.message);
                  }
              } else {
                  // Manejar otros tipos de errores
                  console.error('Error inesperado:', error);
              }
              // Aquí puedes decidir cómo quieres manejar el error.
              // Por ejemplo, podrías lanzar el error, retornar `null`, o retornar un objeto de error personalizado.
              throw error; // O manejar de otra manera
          }
      }
  
  
      async listar(): Promise<Opcion[]>{
  
          const opcionBD = await prisma.opcion.findMany();
  
          const datos = opcionBD.map((opcion: { [key: string]: any; }) => Opcion.fromObject(opcion));
          console.log(datos);
         
          return datos;
      }
      async getId(id: number): Promise<Opcion>{
  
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