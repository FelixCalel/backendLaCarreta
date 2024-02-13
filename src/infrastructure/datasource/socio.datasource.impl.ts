import { PrismaClientKnownRequestError } from "@prisma/client/runtime/library";
import { prisma } from "../../data/postgres";
import { socioDataSource } from "../../domain/datasources/socio.datasource";
import { CrearSocioDto } from "../../domain/dtos/socios/crear-socio.dto";
import { ActualizarSocioDto } from "../../domain/dtos/socios/update-socio.dto";
import { SocioNegocio } from "../../domain/entities/socios.entity";




export class SocioDataSourceImpl implements socioDataSource{


  async   crear(crearSocioDto: CrearSocioDto): Promise<SocioNegocio> {
        
    try {

        const socio = await prisma.socioNegocio.create({
            data: crearSocioDto as any,
         }) 

         console.log(socio)
      
    return SocioNegocio.fromObject(socio);       
        
    } catch (error) {

        console.error(error);
        throw new Error(`No se pudo crear el socio de negocio: ${error}`);
        
    }
        
        
        
    }

    public async update(dto: ActualizarSocioDto): Promise<SocioNegocio> {
        console.log(dto.id);
    
        try {
            const updatesocio = await prisma.socioNegocio.update({
                where: { id: dto.id },
                data: dto.values
            });
    
            console.log(updatesocio);
            return SocioNegocio.fromObject(updatesocio);
        } catch (error) {
            if (error instanceof PrismaClientKnownRequestError) {
                // Aquí puedes manejar errores específicos de Prisma. Por ejemplo:
                if (error.code === 'P2025') {
                    // Manejar el error "Registro no encontrado"
                    console.error('Error: El SocioNegocio no fue encontrado.');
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


    async getAll(): Promise<SocioNegocio[]>{

        const sociosBD = await prisma.socioNegocio.findMany();

        const datos = sociosBD.map(socio => SocioNegocio.fromObject(socio));
        console.log(datos);
       
        return datos;
    }
    async getId(id: number): Promise<SocioNegocio>{

        const socio = await prisma.socioNegocio.findMany({

            where: {
                id
            }
        });
        return SocioNegocio.fromObject(socio);

    }



}