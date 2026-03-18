import { PrismaClient } from '@prisma/client';
import { prismaClientOptions } from '../config/prisma-client-options';

const prisma = new PrismaClient(prismaClientOptions);

async function main() {
    console.log('Iniciando script de migración para Procesos y Etapas de Compras...');

    let proceso = await prisma.proceso.findFirst({
        where: { name: 'Compras' },
    });

    if (!proceso) {
        proceso = await prisma.proceso.create({
            data: {
                name: 'Compras',
                state: true,
                create_by: 1,
            },
        });
        console.log(`Proceso '${proceso.name}' creado con ID: ${proceso.id}`);
    } else {
        console.log(`Proceso '${proceso.name}' ya existía con ID: ${proceso.id}`);
    }

    const etapasDef = [
        { nombre: 'Pendiente', orden: 1 },
        { nombre: 'Asignado', orden: 2 },
        { nombre: 'Exportado', orden: 3 },
        { nombre: 'Archivado/Finalizado', orden: 4 },
    ];

    const etapasCreadas = [];
    for (let i = 0; i < etapasDef.length; i++) {
        const etapaData = etapasDef[i];

        let etapa = await prisma.etapa.findFirst({
            where: {
                proceso_id: proceso.id,
                nombre: etapaData.nombre,
            },
        });

        if (!etapa) {
            const anterior = i > 0 ? etapasDef[i - 1].orden : 0;
            const siguiente = i < etapasDef.length - 1 ? etapasDef[i + 1].orden : 0;

            etapa = await prisma.etapa.create({
                data: {
                    proceso_id: proceso.id,
                    nombre: etapaData.nombre,
                    anterior: anterior,
                    siguiente: siguiente,
                    orden: etapaData.orden,
                    estado: true,
                    create_by: 1,
                },
            });
            console.log(` Etapa '${etapa.nombre}' creada con ID: ${etapa.id}`);
        } else {
            console.log(` Etapa '${etapa.nombre}' ya existía con ID: ${etapa.id}`);
        }
        etapasCreadas.push(etapa);
    }

    const etapaArchivado = etapasCreadas.find((e) => e.nombre === 'Archivado/Finalizado');
    if (!etapaArchivado) {
        throw new Error('No se pudo encontrar o crear la etapa de Archivado.');
    }

    const cutOffDate = new Date('2025-05-01T00:00:00Z');

    console.log(`\nBuscando transacciones de compras creadas antes de: ${cutOffDate.toISOString()}...`);

    const comprasAntiguas = await prisma.compras.findMany({
        where: {
            fecha: {
                lt: cutOffDate,
            },
        },
        select: { id: true },
    });

    console.log(`Se encontraron ${comprasAntiguas.length} compras a archivar.`);

    let migrados = 0;
    for (const c of comprasAntiguas) {
        const yaArchivado = await prisma.proceso_etapa_compras.findFirst({
            where: {
                compra_id: c.id,
                etapa_id: etapaArchivado.id,
            },
        });

        if (!yaArchivado) {
            await prisma.proceso_etapa_compras.create({
                data: {
                    compra_id: c.id,
                    etapa_id: etapaArchivado.id,
                    usuario_id: 1,
                    comentario: 'Archivado Automáticamente por script de Go-Live',
                    estado: true,
                    create_by: 1,
                },
            });
            migrados++;
        }
    }

    console.log(`${migrados} compras fueron archivadas exitosamente.`);
    console.log('Script de inicialización finalizado!');
}

main()
    .catch((e) => {
        console.error('Error durante la migración:');
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
