import { prisma } from "../../data/postgres"
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { CrearPermisoDto } from "../../domain/dtos/permisos/crear-permiso.dto";
import { ActualizarPermisoDto } from "../../domain/dtos/permisos/update-permiso.dto";
import { Permiso } from "../../domain/entities/permisos.entity";




export class PermisoDataSourceImpl implements PermisoDataSourceImpl{


    async   crear(crearPermisoDto: CrearPermisoDto): Promise<Permiso> {
          
      try {
  
          const permiso = await prisma.permiso.create({
              data: crearPermisoDto as any,
           }) 
  
           console.log(permiso)
        
      return Permiso.fromObject(Permiso);       
          
      } catch (error) {
  
          console.error(error);
          throw new Error(`No se pudo crear el permiso: ${error}`);
          
      }
          
          
          
      }

      
  
      public async update(dto: ActualizarPermisoDto): Promise<Permiso> {
          console.log(dto.id);
      
          try {
              const updatepermiso = await prisma.permiso.update({
                  where: { id: dto.id },
                  data: dto.values
              });
      
              console.log(updatepermiso);
              return Permiso.fromObject(updatepermiso);
          } catch (error) {
              if (error instanceof PrismaClientKnownRequestError) {
                  // Aquí puedes manejar errores específicos de Prisma. Por ejemplo:
                  if (error.code === 'P2025') {
                      // Manejar el error "Registro no encontrado"
                      console.error('Error: El permiso no fue encontrada.');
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
  
  
      async listar(): Promise<Permiso[]>{
  
          const permisoBD = await prisma.permiso.findMany();
  
          const datos = permisoBD.map((permiso) => Permiso.fromObject(permiso));
          console.log(datos);
         
          return datos;
      }
      async getId(id: number): Promise<Permiso>{
  
          const opcion = await prisma.permiso.findMany({
  
              where: {
                  id
              }
          });
          return Permiso.fromObject(opcion);
  
      }
    }