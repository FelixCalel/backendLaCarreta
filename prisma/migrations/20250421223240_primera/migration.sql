/*
  Warnings:

  - You are about to drop the column `categoriaId` on the `productos` table. All the data in the column will be lost.
  - You are about to drop the column `imagenPrincipal` on the `productos` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "productos" DROP CONSTRAINT "productos_categoriaId_fkey";

-- DropIndex
DROP INDEX "productos_categoriaId_id_idx";

-- AlterTable
ALTER TABLE "productos" DROP COLUMN "categoriaId",
DROP COLUMN "imagenPrincipal",
ADD COLUMN     "empaque" TEXT,
ADD COLUMN     "grupo" TEXT,
ADD COLUMN     "marca" TEXT,
ADD COLUMN     "subgrupo" TEXT,
ADD COLUMN     "tipo" TEXT;

-- CreateIndex
CREATE INDEX "productos_id_idx" ON "productos"("id");
