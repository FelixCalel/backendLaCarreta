-- DropForeignKey
ALTER TABLE "usuarios" DROP CONSTRAINT "usuarios_paisId_fkey";

-- AlterTable
ALTER TABLE "usuarios" ALTER COLUMN "paisId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "usuarios" ADD CONSTRAINT "usuarios_paisId_fkey" FOREIGN KEY ("paisId") REFERENCES "paises"("id") ON DELETE SET NULL ON UPDATE CASCADE;
