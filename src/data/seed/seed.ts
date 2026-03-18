import { PrismaClient } from '@prisma/client';
import { prismaClientOptions } from '../../config/prisma-client-options';

const prisma = new PrismaClient(prismaClientOptions);

async function main() {
    const nuevoUsuario = await prisma.usuario.create({
        data: {
            nombre: 'admin',
            apellido: 'sistema',
            correo: 'desarrollo1@popoyan.com.gt',
            contrasena: 'admin123',
            telefono: '1234567890',
            firebase_uid: 'seed-admin-uid',
            paisId: 1,
            roleId: 1,
            estaActivo: true,
        },
    });

    console.log(`Nuevo usuario creado: ${nuevoUsuario.nombre}`);
}

main()
    .catch(e => {
        //  throw e;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
