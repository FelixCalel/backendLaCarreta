import { ApolloServer } from "apollo-server-express";
import { mergeTypeDefs, mergeResolvers } from "@graphql-tools/merge";
import { prisma } from "../config/database";

// Importar los schemas y resolvers directamente
import { typeDefs as proveedorTypeDefs } from "./proveedores/proveedor.schema";
import { resolvers as proveedorResolvers } from "./proveedores/proveedor.resolvers";

// Crear arrays con los typeDefs y resolvers importados
const typeDefsArray = [proveedorTypeDefs];
const resolversArray = [proveedorResolvers];

// Unir los typeDefs y resolvers
const typeDefs = mergeTypeDefs(typeDefsArray);
const resolvers = mergeResolvers(resolversArray);

export async function createApolloServer() {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: () => ({
      prisma,
    }),
    introspection: true,
  });

  await server.start();
  return server;
}
