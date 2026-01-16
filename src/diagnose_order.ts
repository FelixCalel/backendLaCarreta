
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    const pedidoId = 3110;
    console.log(`Checking Validating Trust Token status for Pedido ${pedidoId}...`);

    const pedido = await prisma.pedido.findUnique({
        where: { id: pedidoId },
        include: {
            detallesPedido: true
        }
    });

    if (!pedido) {
        console.log('Pedido not found');
        return;
    }

    console.log('Pedido:', {
        id: pedido.id,
        estadoId: pedido.estadoId,
        fechaOrden: pedido.fechaOrden,
        comentario: pedido.comentario,
        usuarioId: pedido.usuarioId,
        detallesCount: pedido.detallesPedido.length
    });

    const activeDetails = pedido.detallesPedido.filter(d => d.cantidad > 0);
    console.log('Detalles with cantidad > 0:', activeDetails.length);
    activeDetails.forEach(d => {
        console.log(` - ProductId: ${d.productoId}, Cantidad: ${d.cantidad}`);
    });

    console.log('Checking if it would be picked up by exportarPedidosPendientes...');
    if (pedido.estadoId === 3) {
        console.log('Status is 3 (Approved). It SHOULD be picked up.');
    } else {
        console.log(`Status is ${pedido.estadoId}. It will NOT be picked up (Requires 3).`);
    }
}

main()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
