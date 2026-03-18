import { PrismaClient } from "@prisma/client";
import { generateTrazabilidad } from "./trazabilidad";
import { prismaClientOptions } from "../../config/prisma-client-options";

const prisma = new PrismaClient(prismaClientOptions);

async function main() {
    const pendientes = await prisma.prod_pedido_produccion.findMany({
        where: { trazabilidad_Prod: null },
        select: {
            id: true,
            create_at: true,
            detallePedido: {
                select: {
                    pedido: { select: { deudorId: true } },
                },
            },
        },
    });

    console.log(`Encontrados ${pendientes.length} registros pendientes…`);

    let contador = 0;
    for (const rec of pendientes) {
        const deudorId = rec.detallePedido.pedido.deudorId;
        const fecha = rec.create_at;
        try {
            const traz = await generateTrazabilidad(deudorId, fecha);

            await prisma.prod_pedido_produccion.update({
                where: { id: rec.id },
                data: { trazabilidad_Prod: traz },
            });

            contador++;
            if (contador % 50 === 0) {
                console.log(`  → Procesados ${contador}/${pendientes.length}`);
            }
        } catch (err) {
            console.error(`Error en registro ${rec.id}:`, err);
        }
    }

    console.log(`¡Terminado! Se actualizaron ${contador} trazabilidades.`);
}

main()
    .catch(console.error)
    .finally(() => void prisma.$disconnect());
