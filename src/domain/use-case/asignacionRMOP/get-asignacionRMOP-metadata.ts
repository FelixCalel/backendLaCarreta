import { prisma } from "../../../data/postgres"; 
import { asignarRMOPMetadataDTO } from "../../dtos/AsignarRoleModuloOpcionesPermisos/AsignarRMOP-metadata.dto";


export class GetAsignarRMOPMetadataUseCase {
    async execute(): Promise<asignarRMOPMetadataDTO[]> {
        try {
            const result = await prisma.$queryRaw<
                Array<{ column_name: string; data_type: string }>
            >`
                SELECT column_name, data_type 
                FROM information_schema.columns 
                WHERE table_name = 'asignar_role_modulo_opcion_permiso';
            `;
            const metadata = result.map((column: { column_name: string; data_type: string }) => 
                new asignarRMOPMetadataDTO(column.column_name, column.data_type)
            );
            return metadata;
        } catch (error) {
            console.error("Error ejecutando la consulta:", error);
            throw new Error("Error al obtener la metadata");
        }
    }
}
