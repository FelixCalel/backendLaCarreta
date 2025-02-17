-- DropForeignKey
ALTER TABLE "ProveedorAsignado" DROP CONSTRAINT "ProveedorAsignado_compraId_fkey";

-- DropForeignKey
ALTER TABLE "ProveedorAsignado" DROP CONSTRAINT "ProveedorAsignado_proveedorId_fkey";

-- AlterTable
ALTER TABLE "ProveedorAsignado" ADD COLUMN     "creadoEl" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AddForeignKey
ALTER TABLE "ProveedorAsignado" ADD CONSTRAINT "ProveedorAsignado_compraId_fkey" FOREIGN KEY ("compraId") REFERENCES "Compras"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProveedorAsignado" ADD CONSTRAINT "ProveedorAsignado_proveedorId_fkey" FOREIGN KEY ("proveedorId") REFERENCES "Proveedor"("id") ON DELETE CASCADE ON UPDATE CASCADE;
