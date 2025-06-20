import { prisma } from "../../../data/postgres";
import { ModuloMetadataDTO } from "../../dtos/modulos/modulo-metadata.dto";

export class GetModuloMetadataUseCase {
    async execute(): Promise<ModuloMetadataDTO[]> {
        const result = await prisma.$queryRaw<
            Array<{ column_name: string; data_type: string }>
        >`
            SELECT column_name, data_type 
            FROM information_schema.columns 
            WHERE table_name = 'modulo';
        `;

        console.log("Metadata Result:", result);

        const metadata = result.map((column) =>
            new ModuloMetadataDTO(column.column_name, column.data_type)
        );

        return metadata;
    }
}
