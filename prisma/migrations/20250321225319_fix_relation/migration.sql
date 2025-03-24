-- DropForeignKey
ALTER TABLE "Compras" DROP CONSTRAINT "Compras_proveedorId_fkey";

-- AlterTable
ALTER TABLE "Compras" ALTER COLUMN "proveedorId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Compras" ADD CONSTRAINT "Compras_proveedorId_fkey" FOREIGN KEY ("proveedorId") REFERENCES "Proveedor"("id") ON DELETE SET NULL ON UPDATE CASCADE;
