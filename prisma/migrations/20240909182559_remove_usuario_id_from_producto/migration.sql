/*
  Warnings:

  - You are about to drop the column `usuarioId` on the `productos` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[id,categoriaId,nombre]` on the table `productos` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "productos_id_categoriaId_usuarioId_nombre_key";

-- AlterTable
ALTER TABLE "productos" DROP COLUMN "usuarioId";

-- CreateIndex
CREATE UNIQUE INDEX "productos_id_categoriaId_nombre_key" ON "productos"("id", "categoriaId", "nombre");
