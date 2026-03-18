import { PrismaPg } from "@prisma/adapter-pg";
import type { Prisma } from "@prisma/client";

const connectionString = process.env.POSTGRES_URL;

export const prismaClientOptions: Prisma.PrismaClientOptions = connectionString
  ? { adapter: new PrismaPg({ connectionString }) }
  : {};
