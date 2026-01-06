import { ApolloServer } from "apollo-server-express";
import { mergeTypeDefs, mergeResolvers } from "@graphql-tools/merge";
import { prisma } from "../config/database";
import { JWTGenerator } from "../config/jwt.adapter";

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
    context: async ({ req }) => {
      const token = req.headers.authorization?.split(" ")[1] || "";
      if (!token) throw new Error("No authenticated");

      const payload = await JWTGenerator.validateToken(token, "accessToken");
      if (!payload) throw new Error("Invalid token");

      return {
        prisma,
        user: payload,
      };
    },
    introspection: true,
  });

  await server.start();
  return server;
}
