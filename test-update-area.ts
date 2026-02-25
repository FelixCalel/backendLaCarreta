import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  const result = await prisma.prod_area.update({
    where: { id: 2 },
    data: { encargado_id: 2 }
  });
  console.log('Result:', result);
}
main().catch(console.error).finally(() => prisma.$disconnect());
