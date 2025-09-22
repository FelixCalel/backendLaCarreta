import { ApolloServer } from "apollo-server-express";
import { loadFilesSync } from "@graphql-tools/load-files";
import { mergeTypeDefs, mergeResolvers } from "@graphql-tools/merge";
import path from "path";
import { prisma } from "../config/database";

// Carga todos los archivos .schema.ts de forma recursiva
const typeDefsArray = loadFilesSync(path.join(__dirname, "./**/*.schema.ts"));
const typeDefs = mergeTypeDefs(typeDefsArray);

// Carga todos los archivos .resolvers.ts de forma recursiva
const resolversArray = loadFilesSync(
  path.join(__dirname, "./**/*.resolvers.ts")
);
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
