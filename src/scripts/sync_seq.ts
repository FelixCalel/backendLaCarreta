import { PrismaClient } from '@prisma/client';
import { prismaClientOptions } from '../config/prisma-client-options';

const prisma = new PrismaClient(prismaClientOptions);

async function main() {
    console.log('Resincronizando secuencias...');

    await prisma.$executeRawUnsafe(`
    SELECT setval('produccion.etapas_id_seq', COALESCE((SELECT MAX(id)+1 FROM produccion.etapas), 1), false);
  `);

    await prisma.$executeRawUnsafe(`
    SELECT setval('produccion.procesos_id_seq', COALESCE((SELECT MAX(id)+1 FROM produccion.procesos), 1), false);
  `);

    await prisma.$executeRawUnsafe(`
    SELECT setval('produccion.procesos_etapas_id_seq', COALESCE((SELECT MAX(id)+1 FROM produccion.procesos_etapas), 1), false);
  `);

    console.log('Secuencias resincronizadas.');
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
