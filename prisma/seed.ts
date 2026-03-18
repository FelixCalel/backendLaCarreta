/// <reference types="node" />
import { PrismaClient } from "@prisma/client";
import { prismaClientOptions } from "../src/config/prisma-client-options";
import { seedPaises } from "./seeders/01-paises";
import { seedTiposEstado } from "./seeders/02-tipos-estado";
import { seedRoles } from "./seeders/03-roles";
import { seedModulos } from "./seeders/04-modulos";
import { seedOpciones } from "./seeders/05-opciones";
import { seedAsignarOpcionModulo } from "./seeders/06-asignaOpcionModulo";
import { seedPermisos } from "./seeders/07-permisos"
import { seedAsignarRoleModuloOpcionPermiso } from "./seeders/08-asignarRoleModuloOpcion";
import { seedCiudades } from "./seeders/09-departamentos";
import { seedRutas } from "./seeders/10-rutas";
//import { seedTiendas } from "./seeders/12-tiendas";
import { seedEmpresas } from "./seeders/11-empresas";
import { seedUsuarios } from "./seeders/13-usuarios";
import { seedProduccion } from "./seeders/14-produccion";

async function main() {
    const prisma = new PrismaClient(prismaClientOptions);
    try {
        await seedPaises(prisma);
        await seedTiposEstado(prisma);
        await seedRoles(prisma);
        await seedModulos(prisma);
        await seedOpciones(prisma);
        await seedAsignarOpcionModulo(prisma);
        await seedPermisos(prisma);
        await seedAsignarRoleModuloOpcionPermiso(prisma);
        await seedCiudades(prisma);
        await seedRutas(prisma);
        //await seedTiendas(prisma);
        await seedEmpresas(prisma);
        await seedUsuarios(prisma);
        await seedProduccion(prisma);
        console.log("🌱 Todos los seeders finalizaron correctamente");
    } catch (error) {
        console.error("❌ Error al ejecutar seeders:", error);
        process.exit(1);
    } finally {
        await prisma.$disconnect();
    }
}

main()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
