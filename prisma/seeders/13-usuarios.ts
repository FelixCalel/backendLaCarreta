import type { PrismaClient } from "@prisma/client";

export async function seedUsuarios(prisma: PrismaClient) {
    const usuarios = [
        {
            nombre: "Felix",
            apellido: "Calel",
            correo: "felixcalel806@gmail.com",
            contrasena: "$2a$10$nrKwn9SENyWWrKK4NlKCOOSiv3SYtdECyVuk54YajbpxJxVbilzU2",
            telefono: "39565006",
            firebase_uid: "DPke9uI9e3TkNX3DPT2nLFeWY222",
            estaActivo: true,
            correoValidado: true,
            paisId: 1,
            roleId: 1,
            rutas: [],
        },
        {
            nombre: "Javier",
            apellido: "Escobar",
            correo: "javier.escobar@popoyan.com.gt",
            contrasena: "$2a$10$AP1ZAJQ0F7a3ofejwdzcMetzb0wznzv8RkQofd8c5VvoEXmUUiQoa",
            telefono: "57911637",
            firebase_uid: "wQddX4EuhdN6Jn42QlO2JeRR2Zl1",
            estaActivo: true,
            correoValidado: false,
            paisId: 1,
            roleId: 2,
            rutas: [1],
        },
    ];

    for (const u of usuarios) {
        const existente = await prisma.usuario.findUnique({
            where: { firebase_uid: u.firebase_uid },
        });
        if (!existente) {
            await prisma.usuario.create({
                data: {
                    nombre: u.nombre,
                    apellido: u.apellido,
                    correo: u.correo,
                    contrasena: u.contrasena,
                    telefono: u.telefono,
                    firebase_uid: u.firebase_uid,
                    estaActivo: u.estaActivo,
                    correoValidado: u.correoValidado,
                    paisId: u.paisId,
                    roleId: u.roleId,
                    rutas: u.rutas.length
                        ? { connect: u.rutas.map(id => ({ id })) }
                        : undefined,
                },
            });
        }
    }

    console.log("✅ Semilla de usuarios completada");
}
