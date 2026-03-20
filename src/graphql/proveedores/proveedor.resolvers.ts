import { prisma } from "../../config/database"; // Importamos nuestra instancia de Prisma

// Los resolvers deben coincidir con lo definido en el schema (typeDefs)
export const resolvers = {
  Query: {
    proveedores: async () => {
      // Usamos Prisma para buscar todos los proveedores
      return await prisma.proveedor.findMany({
        where: { estaActivo: true },
        orderBy: { nombre: "asc" },
      });
    },
    proveedor: async (_parent: unknown, args: { id: string }) => {
      // Buscamos un proveedor por su ID
      const id = parseInt(args.id, 10);
      return await prisma.proveedor.findUnique({ where: { id } });
    },
  },

  Mutation: {
    crearProveedor: async (_parent: unknown, args: { nombre: string }) => {
      // Creamos un nuevo proveedor
      return await prisma.proveedor.create({
        data: {
          nombre: args.nombre,
        },
      });
    },
    actualizarProveedor: async (
      _parent: unknown,
      args: { id: string; input: { nombre?: string; estaActivo?: boolean } }
    ) => {
      const id = parseInt(args.id, 10);
      // Actualizamos el proveedor
      return await prisma.proveedor.update({
        where: { id },
        data: args.input,
      });
    },
    eliminarProveedor: async (_parent: unknown, args: { id: string }) => {
      const id = parseInt(args.id, 10);
      // En lugar de borrar, a menudo es mejor hacer un borrado lógico
      return await prisma.proveedor.update({
        where: { id },
        data: { estaActivo: false },
      });
      // Si quisieras borrarlo de verdad, usarías:
      // return await prisma.proveedor.delete({ where: { id } });
    },

    actualizarTodosProveedores: async (
      _parent: unknown,
      args: { estaActivo: boolean }
    ) => {
      // Usamos updateMany para actualizar todos los registros que cumplan el criterio.
      // Un "where" vacío significa "todos los registros".
      await prisma.proveedor.updateMany({
        where: {},
        data: {
          estaActivo: args.estaActivo,
        },
      });

      // Devolvemos todos los proveedores para que el cliente pueda ver el resultado.
      return await prisma.proveedor.findMany();
    },
  },

  // Opcional: Si los nombres de campo no coinciden 1:1 con el modelo de Prisma,
  // puedes resolver campos individuales aquí. En este caso, coinciden.
  Proveedor: {
    // El 'parent' es el objeto 'proveedor' que viene de la consulta de Prisma.
    // Accedemos a su propiedad 'creadoEl' (que es un objeto Date) y la formateamos.
    creadoEl: (parent: { creadoEl: Date }) => parent.creadoEl.toISOString(),
  },
};
