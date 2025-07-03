import type { PrismaClient } from "@prisma/client";

export async function seedEmpresas(prisma: PrismaClient) {
    const empresas = [
        {
            nombre: "La Carreta",
            alias: "LC",
            nit: "",
            serie: null,
            baseDatos: "WPruebas_01_PY_MaryLinda",
            ipBaseDatos: "SAP-TEM",
            estaActivo: true,
            paisId: 1,
        },
    ];

    for (const e of empresas) {
        const existente = await prisma.empresa.findFirst({
            where: {
                nombre: e.nombre,
                baseDatos: e.baseDatos,
            },
        });

        if (!existente) {
            await prisma.empresa.create({ data: e });
        }
    }

    console.log("✅ Semilla de empresas completada");
}
