

import { prisma } from "../../../data/postgres"; 
import { UsuarioMetadataDTO } from "../../dtos/user/usuario-metada.dto";


export class GetUsuarioMetadataUseCase {
    async execute(): Promise<UsuarioMetadataDTO[]>{
        const result = await prisma.$queryRaw<
        Array<{ column_name: string; data_type: string }>
      >`
        SELECT column_name, data_type 
        FROM information_schema.columns 
        WHERE table_name = 'Usuario';
      `;
        
      const metadata = result.map((column: { column_name: string; data_type: string }) => 
        new UsuarioMetadataDTO(column.column_name, column.data_type,1)
      );

        return metadata;
    }
    // Convertimos las popiedades y tipos a DTO 
    
}