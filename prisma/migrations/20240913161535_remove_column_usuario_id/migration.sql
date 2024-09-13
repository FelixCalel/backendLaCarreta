/*
  Warnings:

  - You are about to drop the column `usuarioId` on the `rutas` table. All the data in the column will be lost.
  - Made the column `paisId` on table `rutas` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "rutas" DROP CONSTRAINT "rutas_paisId_fkey";

-- AlterTable
ALTER TABLE "rutas" DROP COLUMN "usuarioId",
ALTER COLUMN "paisId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "rutas" ADD CONSTRAINT "rutas_paisId_fkey" FOREIGN KEY ("paisId") REFERENCES "Pais"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
