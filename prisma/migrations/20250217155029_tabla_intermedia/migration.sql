-- DropForeignKey
ALTER TABLE "Compras" DROP CONSTRAINT "Compras_proveedorId_fkey";

-- AlterTable
ALTER TABLE "Compras" ADD COLUMN     "cantidadAsignada" INTEGER DEFAULT 0;

-- CreateTable
CREATE TABLE "ProveedorAsignado" (
    "id" SERIAL NOT NULL,
    "compraId" INTEGER NOT NULL,
    "proveedorId" INTEGER NOT NULL,
    "cantidad" INTEGER NOT NULL,

    CONSTRAINT "ProveedorAsignado_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "ProveedorAsignado" ADD CONSTRAINT "ProveedorAsignado_compraId_fkey" FOREIGN KEY ("compraId") REFERENCES "Compras"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProveedorAsignado" ADD CONSTRAINT "ProveedorAsignado_proveedorId_fkey" FOREIGN KEY ("proveedorId") REFERENCES "Proveedor"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
