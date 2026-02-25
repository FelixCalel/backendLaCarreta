import { PrismaClient } from '@prisma/client'; const prisma = new PrismaClient(); prisma.Role.findMany().then(console.log).finally(()=>prisma.());
