// prisma/seeders/04-modulos.ts
import type { PrismaClient } from "@prisma/client";

export async function seedModulos(prisma: PrismaClient) {
    const modulos = [
        { id: 2, nombre: "Pedido", descripcion: "El usuario que se registre tendra opcion de crear pedido", ruta: "#", icono: "FaTools", estado: true, created_by: 1, updated_by: 1 },
        { id: 1, nombre: "Administración", descripcion: "Aca el administrador podra gestionar los modulos", ruta: "#", icono: "MdPerson", estado: true, created_by: 1, updated_by: 1 },
        { id: 3, nombre: "Ventas", descripcion: "El gestor de ventas podra aprobar o cancelar pedido", ruta: "#", icono: "FiShoppingCart", estado: true, created_by: 1, updated_by: 1 },
        { id: 9, nombre: "Compras", descripcion: "Gestionar las compras de los proveedores y clientes", ruta: "#", icono: "FaCashRegister", estado: true, created_by: 1, updated_by: 1 },
        { id: 11, nombre: "Ejemplo", descripcion: "Modulo de ejemplo", ruta: "#", icono: "FaThumbsUp", estado: true, created_by: 1, updated_by: 1 },
        { id: 12, nombre: "Gestión área", descripcion: "Este modulo es de producción", ruta: "#", icono: "FiClipboard", estado: true, created_by: 1, updated_by: 1 },
        { id: 13, nombre: "Orden de Producción", descripcion: "Aca se registrara la cantidad según el ecargado de cada mesa", ruta: "#", icono: "AiFillDashboard", estado: true, created_by: 1, updated_by: 1 },
    ];

    await prisma.modulo.createMany({
        data: modulos,
        skipDuplicates: true,
    });

    console.log("✅ Módulos seed completos");
}
