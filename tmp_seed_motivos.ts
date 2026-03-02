import { PrismaClient } from '@prisma/client';
declare var process: any;

const prisma = new PrismaClient();

const motivos = [
    "DEGUSTACION",
    "MUESTRAS",
    "SALIDA A LA BASURA",
    "CAMBIO",
    "DONACION",
    "ENTREGA COCINA",
    "DEVOLUCION A PROVEEDOR",
    "VENTAS/OBSEQUIO"
];

async function main() {
    for (const nombre of motivos) {
        await prisma.motivoSalidaInventario.upsert({
            where: { nombre },
            update: {},
            create: {
                nombre,
                descripcion: `Motivo: ${nombre}`,
                estado: true,
            },
        });
    }
    console.log('Motivos insertados correctamente');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
