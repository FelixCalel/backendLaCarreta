/*
  Warnings:

  - Made the column `proveedorId` on table `Compras` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Compras" ALTER COLUMN "proveedorId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "Compras" ADD CONSTRAINT "Compras_proveedorId_fkey" FOREIGN KEY ("proveedorId") REFERENCES "Proveedor"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
