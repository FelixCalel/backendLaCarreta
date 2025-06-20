import { PedidoProductionMetadataDTO } from "../../dtos/produccion/pedidoProduccion/get-metadata-pedido.dto";
import { prisma } from "../../../data/postgres";

export class GetPedidoProductionMetadataUseCase {
    async execute(tableName: string): Promise<PedidoProductionMetadataDTO[]> {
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
      FROM information_schema.columns
      WHERE table_schema = 'public'
        AND table_name = ${tableName};
    `;

        console.log("Metadata Result:", result);

        return result.map(
            column =>
                new PedidoProductionMetadataDTO(
                    column.column_name,
                    column.data_type,
                    column.is_nullable,
                    column.column_default
                )
        );
    }
}
