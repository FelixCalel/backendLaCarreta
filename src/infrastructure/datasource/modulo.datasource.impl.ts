import { prisma } from "../../data/postgres"
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { Modulo } from "../../domain/entities/modulos.entity";
import { CrearModuloDto } from "../../domain/dtos/modulos/crear-modulo.dto";
import { ActualizarModuloDto } from "../../domain/dtos/modulos/update-modulo.dto";





export class ModuloDataSourceImpl implements ModuloDataSourceImpl{


    async   crear(crearModuloDto: CrearModuloDto): Promise<Modulo> {
          
      try {
  
          const modulo = await prisma.modulo.create({
              data: crearModuloDto as any,
           }) 
  
           console.log(modulo)
        
      return Modulo.fromObject(Modulo);       
          
      } catch (error) {
  
          console.error(error);
          throw new Error(`No se pudo crear la modulo: ${error}`);
          
      }
          
          
          
      }
  
      public async update(dto: ActualizarModuloDto): Promise<Modulo> {
          console.log(dto.id);
      
          try {
              const updatemodulo = await prisma.modulo.update({
                  where: { id: dto.id },
                  data: dto.values
              });
      
              console.log(updatemodulo);
              return Modulo.fromObject(updatemodulo);
          } catch (error) {
              if (error instanceof PrismaClientKnownRequestError) {
                  // Aquí puedes manejar errores específicos de Prisma. Por ejemplo:
                  if (error.code === 'P2025') {
                      // Manejar el error "Registro no encontrado"
                      console.error('Error: El modulo no fue encontrada.');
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
  
  
      async listar(): Promise<Modulo[]>{
  
          const moduloBD = await prisma.modulo.findMany();
  
          const datos = moduloBD.map((modulo: { [key: string]: any; }) => Modulo.fromObject(modulo));
          console.log(datos);
         
          return datos;
      }
      async getId(id: number): Promise<Modulo>{
  
          const modulo = await prisma.modulo.findMany({
  
              where: {
                  id
              }
          });
          return Modulo.fromObject(modulo);
  
      }

      async eliminar(id: number): Promise<void> {
        try {
            await prisma.modulo.delete({
                where: { id }
            });
        } catch (error) {
            const err = error as Error;
            throw new Error(`No se pudo eliminar la asignación con ID ${id}: ${err.message}`);
        }
        
    }

    }