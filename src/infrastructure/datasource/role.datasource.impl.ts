import { prisma } from "../../data/postgres"
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { Role } from "../../domain/entities/roles.entity";
import { CrearRoleDto } from "../../domain/dtos/roles/crear-role.dto";
import { ActualizarRoleDto } from "../../domain/dtos/roles/update-role.dto";





export class RoleDataSourceImpl implements RoleDataSourceImpl{


    async   crear(crearRoleDto: CrearRoleDto): Promise<Role> {
          
      try {
  
          const role = await prisma.role.create({
              data: crearRoleDto as any,
           }) 
  
           console.log(role)
        
      return Role.fromObject(role);       
          
      } catch (error) {
  
          console.error(error);
          throw new Error(`No se pudo crear la Role: ${error}`);
          
      }
          
          
          
      }
  
      public async update(dto: ActualizarRoleDto): Promise<Role> {
          console.log(dto.id);
      
          try {
              const updateRole = await prisma.role.update({
                  where: { id: dto.id },
                  data: dto.values
              });
      
              console.log(updateRole);
              return Role.fromObject(updateRole);
          } catch (error) {
              if (error instanceof PrismaClientKnownRequestError) {
                  // Aquí puedes manejar errores específicos de Prisma. Por ejemplo:
                  if (error.code === 'P2025') {
                      // Manejar el error "Registro no encontrado"
                      console.error('Error: El Role no fue encontrada.');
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
  
  
      async listar(): Promise<Role[]> {
        try {
            const roles = await prisma.role.findMany();
            console.log("Roles obtenidos desde la base de datos:", roles); // Agrega este log para ver si obtienes datos
    
            if (roles.length === 0) {
                throw new Error("No se encontraron roles"); // Maneja la situación de no tener roles
            }
    
            const datos = roles.map((role) => Role.fromObject(role)); // Convierte a la entidad Role
            return datos;
        } catch (error) {
            console.error("Error al listar roles:", error);
            throw new Error("Error al listar roles"); // Asegúrate de lanzar un error adecuado si algo falla
        }
    }
    
 




      async getId(id: number): Promise<Role>{
  
          const role = await prisma.role.findMany({
  
              where: {
                  id
              }
          });
          return Role.fromObject(role);
  
      }

      async eliminar(id: number): Promise<void> {
        try {
            await prisma.role.delete({
                where: { id }
            });
        } catch (error) {
            const err = error as Error;
            throw new Error(`No se pudo eliminar la asignación con ID ${id}: ${err.message}`);
        }
        
    }
    }