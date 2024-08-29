/*
  Warnings:

  - Added the required column `paisId` to the `Empresa` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "detalles_orden" DROP CONSTRAINT "detalles_orden_empresaId_fkey";

-- DropForeignKey
ALTER TABLE "deudores" DROP CONSTRAINT "deudores_empresaId_fkey";

-- DropForeignKey
ALTER TABLE "deudores" DROP CONSTRAINT "deudores_listaPrecioPrincipal_fkey";

-- DropForeignKey
ALTER TABLE "deudores" DROP CONSTRAINT "deudores_paisId_fkey";

-- DropForeignKey
ALTER TABLE "tiendas" DROP CONSTRAINT "tiendas_deudorId_fkey";

-- AlterTable
ALTER TABLE "Empresa" ADD COLUMN     "paisId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "Empresa" ADD CONSTRAINT "Empresa_paisId_fkey" FOREIGN KEY ("paisId") REFERENCES "Pais"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
