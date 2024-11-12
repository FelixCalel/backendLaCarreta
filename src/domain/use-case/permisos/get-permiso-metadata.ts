import { prisma } from "../../../data/postgres"; 
import { PermisoMetadataDTO } from "../../dtos/permisos/permiso-permiso.dto";

export class GetPermisoMetadataUseCase {
    async execute(): Promise<PermisoMetadataDTO[]>{
        const result = await prisma.$queryRaw<
        Array<{ column_name: string; data_type: string }>
      >`
        SELECT column_name, data_type 
        FROM information_schema.columns 
        WHERE table_name = 'permiso';
      `;
        
      const metadata = result.map((column: { column_name: string; data_type: string }) => 
        new PermisoMetadataDTO(column.column_name, column.data_type)
      );

        return metadata;
    }
    // Convertimos las popiedades y tipos a DTO 
    
}