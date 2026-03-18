import { PrismaClient } from '@prisma/client';
import { prismaClientOptions } from '../config/prisma-client-options';

const prisma = new PrismaClient(prismaClientOptions);

async function main() {
    console.log('Fixing sequence for Tienda...');

    try {
        const maxIdResult = await prisma.tienda.aggregate({
            _max: {
                id: true,
            },
        });

        const maxId = maxIdResult._max.id || 0;
        console.log(`Max ID found for Tienda: ${maxId}`);

        const result: any = await prisma.$queryRawUnsafe(`SELECT pg_get_serial_sequence('tiendas', 'id') as seq`);
        const dynamicSeq = result[0]?.seq;

        if (dynamicSeq) {
            console.log(`Found sequence name for Tienda: ${dynamicSeq}`);

            if (maxId > 0) {
                await prisma.$executeRawUnsafe(`SELECT setval('${dynamicSeq}', ${maxId})`);
                console.log(`Sequence ${dynamicSeq} reset to ${maxId}`);
            } else {
                await prisma.$executeRawUnsafe(`SELECT setval('${dynamicSeq}', 1, false)`);
                console.log(`Sequence ${dynamicSeq} reset to start at 1`);
            }
        } else {
            console.error('Could not find sequence for table tiendas column id');
        }

        console.log('Fixing sequence for Ruta...');
        const maxIdResultRuta = await prisma.ruta.aggregate({
            _max: {
                id: true,
            },
        });

        const maxIdRuta = maxIdResultRuta._max.id || 0;
        console.log(`Max ID found for Ruta: ${maxIdRuta}`);

        const resultRuta: any = await prisma.$queryRawUnsafe(`SELECT pg_get_serial_sequence('rutas', 'id') as seq`);
        const dynamicSeqRuta = resultRuta[0]?.seq;

        if (dynamicSeqRuta) {
            console.log(`Found sequence name for Ruta: ${dynamicSeqRuta}`);
            if (maxIdRuta > 0) {
                await prisma.$executeRawUnsafe(`SELECT setval('${dynamicSeqRuta}', ${maxIdRuta})`);
                console.log(`Sequence ${dynamicSeqRuta} reset to ${maxIdRuta}`);
            } else {
                await prisma.$executeRawUnsafe(`SELECT setval('${dynamicSeqRuta}', 1, false)`);
                console.log(`Sequence ${dynamicSeqRuta} reset to start at 1`);
            }
        } else {
            console.error('Could not find sequence for table rutas column id');
        }

    } catch (error) {
        console.error('Error:', error);
    }
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
