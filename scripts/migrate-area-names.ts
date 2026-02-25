import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('--- Iniciando migración de nombres de áreas ---');

    // Buscamos todas las áreas que tengan una opción asociada y cuyo nombre sea el default
    const areas = await prisma.prod_area.findMany({
        include: {
            opcion: true
        }
    });

    console.log(`Encontradas ${areas.length} áreas para procesar.`);

    for (const area of areas) {
        if (area.opcion && (area.nombre === 'Área Sin Nombre' || !area.nombre)) {
            console.log(`Actualizando área ID ${area.id}: ${area.nombre} -> ${area.opcion.nombre}`);
            await prisma.prod_area.update({
                where: { id: area.id },
                data: { nombre: area.opcion.nombre }
            });
        } else {
            console.log(`Saltando área ID ${area.id} (Nombre actual: ${area.nombre})`);
        }
    }

    console.log('--- Migración completada ---');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
