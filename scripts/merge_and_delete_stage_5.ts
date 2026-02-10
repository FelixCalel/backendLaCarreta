
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    try {
        console.log('Starting Stage 5 cleanup...');

        console.log("Moving proceso_etapa records from Stage 5 to Stage 4...");
        const updateProcesoEtapa = await prisma.proceso_etapa.updateMany({
            where: { etapa_id: 5 },
            data: { etapa_id: 4 },
        });
        console.log(`Moved ${updateProcesoEtapa.count} records in proceso_etapa.`);

        console.log("Deleting Stage 5...");
        try {
            await prisma.etapa.delete({ where: { id: 5 } });
            console.log("Stage 5 deleted successfully.");
        } catch (error) {
            console.error("Failed to delete Stage 5. Be sure there are no other references.", error);
        }

        const finalEtapas = await prisma.etapa.findMany({ orderBy: { id: 'asc' } });
        console.log(JSON.stringify(finalEtapas, null, 2));

    } catch (error) {
        console.error('Error executing script:', error);
    } finally {
        await prisma.$disconnect();
    }
}

main();
