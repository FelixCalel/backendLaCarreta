
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    try {
        console.log('Starting Etapa cleanup...');

        console.log("Updating Stage 4...");
        const stage4 = await prisma.etapa.upsert({
            where: { id: 4 },
            update: {
                nombre: 'Exportado',
                anterior: 3,
                siguiente: 0,
                orden: 4,
                estado: true,
            },
            create: {
                id: 4,
                proceso_id: 2,
                nombre: 'Exportado',
                anterior: 3,
                siguiente: 0,
                orden: 4,
                estado: true,
                create_by: 1,
            },
        });

        console.log("Checking for Stage 5...");
        const stage5 = await prisma.etapa.findUnique({ where: { id: 5 } });
        if (stage5) {
            console.log("Deleting Stage 5 (Redundant)...");
            try {
                await prisma.etapa.delete({ where: { id: 5 } });
                console.log("Stage 5 deleted.");
            } catch (e) {
                console.log("Could not delete Stage 5 (maybe referenced?), but pointers are updated.");
            }
        }

        console.log("Updating Stage 3...");
        await prisma.etapa.update({
            where: { id: 3 },
            data: { siguiente: 4 }
        });

        await prisma.etapa.update({ where: { id: 1 }, data: { nombre: 'Orden Pedido', orden: 1, siguiente: 2, anterior: 0 } });
        await prisma.etapa.update({ where: { id: 2 }, data: { nombre: 'Despacho', orden: 2, siguiente: 3, anterior: 1 } });
        await prisma.etapa.update({ where: { id: 3 }, data: { nombre: 'Carga SAP', orden: 3, siguiente: 4, anterior: 2 } });
        console.log('Etapa table reorganized (1 -> 2 -> 3 -> 4).');

        const finalEtapas = await prisma.etapa.findMany({ orderBy: { id: 'asc' } });
        console.log(JSON.stringify(finalEtapas, null, 2));

    } catch (error) {
        console.error('Error executing script:', error);
    } finally {
        await prisma.$disconnect();
    }
}

main();
