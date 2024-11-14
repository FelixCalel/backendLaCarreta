import { prisma } from "../../data/postgres"; 
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { ActualizarAsignarMODto } from "../../domain/dtos/AsignarModuloOpciones/update-asignacionMO.dto";
import { CrearAsignacionMODto } from "../../domain/dtos/AsignarModuloOpciones/crear-asignacionMO.dto";
import { AsignarOpcionModulo } from "../../domain/entities/asignar_opcion_modulo.entity";





export class AsignarMODataSourceImpl implements AsignarMODataSourceImpl{


    async   crear(crearAsignarMODto: CrearAsignacionMODto): Promise<AsignarOpcionModulo> {
          
      try {
  
          const asignarmO = await prisma.asignar_opcion_modulo.create({
              data: crearAsignarMODto as any,
           }) 
  
           console.log(asignarmO)
        
      return AsignarOpcionModulo.fromObject(asignarmO);       
          
      } catch (error) {
  
          console.error(error);
          throw new Error(`No se pudo crear la asignacion de modulo opcion: ${error}`);
          
      }
          
          
          
      }
  
      public async update(dto: ActualizarAsignarMODto): Promise<AsignarOpcionModulo> {
          console.log(dto.id);
      
          try {
              const updateasingarmO = await prisma.asignar_opcion_modulo.update({
                  where: { id: dto.id },
                  data: dto.values
              });
      
              console.log(updateasingarmO);
              return AsignarOpcionModulo.fromObject(updateasingarmO);
          } catch (error) {
              if (error instanceof PrismaClientKnownRequestError) {
                  // Aquí puedes manejar errores específicos de Prisma. Por ejemplo:
                  if (error.code === 'P2025') {
                      // Manejar el error "Registro no encontrado"
                      console.error('Error: La Asignacion no fue encontrada.');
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
  
  
      async listar(): Promise<AsignarOpcionModulo[]>{
  
        const asignacionmOBD = await prisma.asignar_opcion_modulo.findMany({
          include: {
              modulo: true,
              opcion: true
          }
    });
    
        const datos = asignacionmOBD.map((asignacion: { [key: string]: any; }) => AsignarOpcionModulo.fromObject(asignacion));
      
       
        return datos;
    }

    
      async getId(id: number): Promise<AsignarOpcionModulo>{
  
          const modulo = await prisma.asignar_opcion_modulo.findMany({
  
              where: {
                  id
              }
          });
          return AsignarOpcionModulo.fromObject(modulo);
  
      }
    }