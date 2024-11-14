import { RoleMetadataDTO } from "../../dtos/roles/role-metadata.dto";
import { Role } from "../../entities/roles.entity";
import { prisma } from "../../../data/postgres"; 


export class GetRoleMetadataUseCase {
    async execute(): Promise<RoleMetadataDTO[]>{
        const result = await prisma.$queryRaw<
        Array<{ column_name: string; data_type: string }>
      >`
        SELECT column_name, data_type 
        FROM information_schema.columns 
        WHERE table_name = 'Role';
      `;
        
      const metadata = result.map((column: { column_name: string; data_type: string }) => 
        new RoleMetadataDTO(column.column_name, column.data_type,1)
      );

        return metadata;
    }
    // Convertimos las popiedades y tipos a DTO 
    
}