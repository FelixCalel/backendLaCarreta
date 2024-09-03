/*
  Warnings:

  - You are about to drop the column `estadoId` on the `ciudades` table. All the data in the column will be lost.
  - You are about to drop the `estados` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[id,paisId,nombre]` on the table `ciudades` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `paisId` to the `ciudades` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "ciudades" DROP CONSTRAINT "ciudades_estadoId_fkey";

-- DropIndex
DROP INDEX "ciudades_id_estadoId_nombre_key";

-- AlterTable
ALTER TABLE "ciudades" DROP COLUMN "estadoId",
ADD COLUMN     "paisId" INTEGER NOT NULL;

-- DropTable
DROP TABLE "estados";

-- CreateIndex
CREATE UNIQUE INDEX "ciudades_id_paisId_nombre_key" ON "ciudades"("id", "paisId", "nombre");

-- AddForeignKey
ALTER TABLE "ciudades" ADD CONSTRAINT "ciudades_paisId_fkey" FOREIGN KEY ("paisId") REFERENCES "Pais"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
