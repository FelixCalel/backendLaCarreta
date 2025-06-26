import { ProductosMetadataDTO } from "../../dtos/productos/get-metadata-item.dto";
import { prisma } from "../../../data/postgres";



export class GetItemsMetadataUseCase {
    async execute(tableName: string): Promise<ProductosMetadataDTO[]> {
        const result = await prisma.$queryRaw<
            Array<{
                column_name: string;
                data_type: string;
                is_nullable: string;
                column_default: string | null;
            }>
        >`
        SELECT 
            column_name,
            data_type,
            is_nullable,
            column_default
        FROM infomration_schema.columns
        WHERE table_schema = 'public'
            AND table_name = ${tableName}; 
        `;

        console.log("Metadata Result:", result);

        return result.map(
            column =>
                new ProductosMetadataDTO(
                    column.column_name,
                    column.data_type,
                    column.is_nullable,
                    column.column_default
                )
        );
    }
}