const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const nuevoUsuario = await prisma.usuario.create({
        data: {
            username: 'admin',
            nit: '123456789',
            nombre_empresa: 'AFITEC',
            correo_electronico: 'walter.rosales@popoyan.com.gt',
            nombres: 'Walter Rene',
            apellidos: 'Rosales Hurtarte',
            telefono: '1234567890',
            celular: '0987654321',
            estado: true,
            created_at: new Date(),
            update_at: new Date(),
            // created_by y update_by son opcionales
        },
    });

    console.log(`Nuevo usuario creado: ${nuevoUsuario.username}`);
}

main()
    .catch(e => {
      //  throw e;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
