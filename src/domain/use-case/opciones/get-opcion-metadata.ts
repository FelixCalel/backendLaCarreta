import { prisma } from "../../../data/postgres"; 
import { OpcionMetadataDTO } from "../../dtos/opciones/opcion-metadata.dto";

export class GetOpcionMetadataUseCase {
    async execute(): Promise<OpcionMetadataDTO[]>{
        const result = await prisma.$queryRaw<
        Array<{ column_name: string; data_type: string }>
      >`
        SELECT column_name, data_type 
        FROM information_schema.columns 
        WHERE table_schema = 'auth'
          AND table_name = 'opciones';
      `;
        
      const metadata = result.map((column: { column_name: string; data_type: string }) => 
        new OpcionMetadataDTO(column.column_name, column.data_type)
      );

        return metadata;
    }
    // Convertimos las popiedades y tipos a DTO 
    
}