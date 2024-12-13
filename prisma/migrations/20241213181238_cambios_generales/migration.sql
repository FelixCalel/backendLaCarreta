/*
  Warnings:

  - A unique constraint covering the columns `[codigo,empresaId]` on the table `productos` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "productos_codigo_key";

-- DropIndex
DROP INDEX "productos_id_categoriaId_nombre_key";

-- AlterTable
ALTER TABLE "Role" ADD COLUMN     "descripcion" VARCHAR(255);

-- AlterTable
ALTER TABLE "pedidos" ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true;

-- AlterTable
ALTER TABLE "productos" ADD COLUMN     "empresaId" INTEGER;

-- CreateIndex
CREATE UNIQUE INDEX "productos_codigo_empresaId_key" ON "productos"("codigo", "empresaId");

-- AddForeignKey
ALTER TABLE "productos" ADD CONSTRAINT "productos_empresaId_fkey" FOREIGN KEY ("empresaId") REFERENCES "empresas"("id") ON DELETE CASCADE ON UPDATE CASCADE;
