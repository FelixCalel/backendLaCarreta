
import { ApolloServer } from 'apollo-server-express';
import { typeDefs } from './proveedor.schema';
import { resolvers } from './proveedor.resolvers';
import { prisma } from '../config/database';

// Crea una función para configurar y devolver el servidor Apollo
export async function createApolloServer() {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    // El contexto es un objeto que está disponible en todos los resolvers.
    // Es perfecto para pasar la instancia de Prisma.
    context: () => ({
      prisma,
    }),
    // Esto habilita el "Playground" de GraphQL en producción también
    introspection: true,
  });

  await server.start();
  return server;
}
