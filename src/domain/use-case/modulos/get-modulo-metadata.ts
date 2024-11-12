import { Modulo } from "../../entities/modulos.entity";
import { prisma } from "../../../data/postgres"; 
import { ModuloMetadataDTO } from "../../dtos/modulos/modulo-metadata.dto";


export class GetModuloMetadataUseCase {
    async execute(): Promise<ModuloMetadataDTO[]>{
        const result = await prisma.$queryRaw<
        Array<{ column_name: string; data_type: string }>
      >`
        SELECT column_name, data_type 
        FROM information_schema.columns 
        WHERE table_name = 'modulo';
      `;
        
      const metadata = result.map((column: { column_name: string; data_type: string }) => 
        new ModuloMetadataDTO(column.column_name, column.data_type)
      );

        return metadata;
    }
    // Convertimos las popiedades y tipos a DTO 
    
}