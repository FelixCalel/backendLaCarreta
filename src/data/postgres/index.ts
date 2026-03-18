import { PrismaClient } from "@prisma/client";
import { prismaClientOptions } from "../../config/prisma-client-options";

export const prisma = new PrismaClient(prismaClientOptions);