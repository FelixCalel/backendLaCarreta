import type { PrismaClient } from "@prisma/client";

export async function seedPaises(prisma: PrismaClient) {
    const paises = [
        { nombre: "Guatemala", dialCode: "+502" },
        { nombre: "El Salvador", dialCode: "+503" },
        { nombre: "Honduras", dialCode: "+504" },
        { nombre: "Nicaragua", dialCode: "+505" },
        { nombre: "Costa Rica", dialCode: "+506" },
        { nombre: "Belice", dialCode: "+501" },
    ];

    await prisma.pais.createMany({
        data: paises,
        skipDuplicates: true,
    });

    console.log("✅ Paises seed completos");
}
