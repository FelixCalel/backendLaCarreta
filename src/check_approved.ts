
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('Checking for ANY orders with estadoId = 3 (Approved)...');

    const approvedOrders = await prisma.pedido.findMany({
        where: { estadoId: 3 },
        take: 5
    });

    console.log(`Found ${approvedOrders.length} approved orders.`);
    if (approvedOrders.length > 0) {
        console.log('Sample approved orders:', approvedOrders.map(p => ({ id: p.id, fechaOrden: p.fechaOrden })));
    } else {
        console.log('No approved orders found in the database.');
    }

    // Also check order 3110 again just to be sure
    const p3110 = await prisma.pedido.findUnique({ where: { id: 3110 }, select: { estadoId: true } });
    console.log('Order 3110 status:', p3110?.estadoId);
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
