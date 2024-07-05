import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { prisma } from "../../data/postgres";
import { ActualizarSocioDto } from "../../domain/dtos/socios/update-socio.dto";
import { Empresa } from "../../domain/entities/empresas.entity";
import { empresaDataSource } from "../../domain/datasources/empresa.datasource";
import { CrearEmpresaDto } from "../../domain/dtos/empresas/crear-empresa.dto";
import { ActualizarEmpresaDto } from "../../domain/dtos/empresas/update-empresa.dto";



export class EmpresaDataSourceImpl implements empresaDataSource{


    async   crear(crearEmpresaDto: CrearEmpresaDto): Promise<Empresa> {
          
        console.log("Esta es la mi dbsap"+crearEmpresaDto.bdsap);
      try {

          const empresa = await prisma.empresa.create({
              data: crearEmpresaDto as any,
           }) 
  
           console.log(empresa)
        
      return Empresa.fromObject(empresa);       
          
      } catch (error) {
  
          console.error(error);
          throw new Error(`No se pudo crear la empresa: ${error}`);
          
      }
                
          
      }
  
      public async update(dto: ActualizarEmpresaDto): Promise<Empresa> {
          console.log(dto.id);
      
          try {
              const updateempresa = await prisma.empresa.update({
                  where: { id: dto.id },
                  data: dto.values
              });
      
              console.log(updateempresa);
              return Empresa.fromObject(updateempresa);
          } catch (error) {
              if (error instanceof PrismaClientKnownRequestError) {
                  // Aquí puedes manejar errores específicos de Prisma. Por ejemplo:
                  if (error.code === 'P2025') {
                      // Manejar el error "Registro no encontrado"
                      console.error('Error: La empresa no fue encontrada.');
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
  
  
      async getAll(): Promise<Empresa[]>{
  
          const empresaBD = await prisma.empresa.findMany();
  
          const datos = empresaBD.map(socio => Empresa.fromObject(socio));
          console.log(datos);
         
          return datos;
      }
      async getId(id: number): Promise<Empresa>{
  
          const empresa = await prisma.empresa.findMany({
  
              where: {
                  id
              }
          });
          return Empresa.fromObject(empresa);
  
      }
    }