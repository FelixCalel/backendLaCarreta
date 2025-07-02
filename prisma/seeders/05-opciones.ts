// prisma/seeders/05-opciones.ts
import type { PrismaClient } from "@prisma/client";

export async function seedOpciones(prisma: PrismaClient) {
    const opciones = [
        { id: 6, nombre: "Crear Pedido", descripcion: "El usuario creara su pedido", ruta: "/pedido/listar", icono: "FaClipboardList", estado: true, created_by: 1, updated_by: 1 },
        { id: 2, nombre: "Departamento", descripcion: "Aca se podra gestionar los departamentos segun el pais", ruta: "/ciudad/listar", icono: "BsFillHouseDoorFill", estado: true, created_by: 1, updated_by: 1 },
        { id: 3, nombre: "Rutas", descripcion: "Aca se podra gestionar las rutas segun el departamento y ciudad", ruta: "/ruta/listar", icono: "FaShippingFast", estado: true, created_by: 1, updated_by: 1 },
        { id: 5, nombre: "Empresa", descripcion: "Aca se podra gestionar las empresas segun el pais", ruta: "/empresa/listar", icono: "BsGraphUp", estado: true, created_by: 1, updated_by: 1 },
        { id: 1, nombre: "Pais", descripcion: "Aca se podran gestionar los paises", ruta: "/pais/listar", icono: "MdApproval", estado: true, created_by: 1, updated_by: 1 },
        { id: 7, nombre: "Pedidos Entrantes", descripcion: "El gestor de ventas podra aprobar o cancelar un pedido entrante", ruta: "/pedidos/entrantes", icono: "FaCheckCircle", estado: true, created_by: 1, updated_by: 1 },
        { id: 8, nombre: "Deus", descripcion: "Gestionar los Deus", ruta: "/deus/listar", icono: "BsPersonCheckFill", estado: true, created_by: 1, updated_by: 1 },
        { id: 10, nombre: "Productos", descripcion: "Aca se podra gestionar los items", ruta: "/items/listar", icono: "FiArchive", estado: true, created_by: 1, updated_by: 1 },
        { id: 11, nombre: "Historial Pedido", descripcion: "Se podra ver el historia de los pedidos realizados", ruta: "/historialPedido/listar", icono: "MdEvent", estado: true, created_by: 1, updated_by: 1 },
        { id: 12, nombre: "Exportar Pedido", descripcion: "Pagina para exportar pedidos por deu a un excel", ruta: "/exportarPedido/listar", icono: "FaBook", estado: true, created_by: 1, updated_by: 1 },
        { id: 4, nombre: "Tienda", descripcion: "Aca se podra gestionar la sucursal(tienda)", ruta: "/tienda/listar", icono: "MdShoppingCart", estado: true, created_by: 1, updated_by: 1 },
        { id: 16, nombre: "Usuarios", descripcion: "Para gestionar los usuarios", ruta: "/admin/usuarios", icono: "FaUsers", estado: true, created_by: 1, updated_by: 1 },
        { id: 14, nombre: "Jefe de compras", descripcion: "Pagina para administradar los compradores", ruta: "/comprador/listar", icono: "AiOutlinePhone", estado: true, created_by: 1, updated_by: 1 },
        { id: 15, nombre: "Control de Calidad", descripcion: "Para verificar los productos que ingresan a planta", ruta: "/ControlCalidad/listar", icono: "FiClipboard", estado: true, created_by: 1, updated_by: 1 },
        { id: 13, nombre: "Comprador", descripcion: "Filtro de los pedidos hechos por compras", ruta: "/comprasPedidos/listar", icono: "MdAssignmentTurnedIn", estado: true, created_by: 1, updated_by: 1 },
        { id: 17, nombre: "Opcion ejemplo", descripcion: "Opcion de prueba", ruta: "#", icono: "AiOutlinePoweroff", estado: true, created_by: 1, updated_by: 1 },
        { id: 18, nombre: "Área redes", descripcion: "Corresponde a mesa 1", ruta: "/area1", icono: "FaNetworkWired", estado: true, created_by: 1, updated_by: 1 },
        { id: 19, nombre: "Área empaque", descripcion: "Corresponde mesa 2 a mesa 5", ruta: "/area2", icono: "FaNetworkWired", estado: true, created_by: 1, updated_by: 1 },
        { id: 20, nombre: "Área Piña-Papaya", descripcion: "Corresponde a mesa 6", ruta: "/area3", icono: "FaNetworkWired", estado: true, created_by: 1, updated_by: 1 },
        { id: 21, nombre: "Área Picapino", descripcion: "Corresponde a mesa 7", ruta: "/area4", icono: "FaNetworkWired", estado: true, created_by: 1, updated_by: 1 },
        { id: 22, nombre: "Área Pila", descripcion: "Corresponde a pilas", ruta: "/area5", icono: "FaLifeRing", estado: true, created_by: 1, updated_by: 1 },
        { id: 23, nombre: "Pendiente", descripcion: "Aca se registrara la cantidad según el ecargado de cada mesa", ruta: "/produccion/orden", icono: "FiArchive", estado: true, created_by: 1, updated_by: 1 },
    ];

    await prisma.opcion.createMany({
        data: opciones,
        skipDuplicates: true,
    });

    console.log("✅ Opciones seed completas");
}
