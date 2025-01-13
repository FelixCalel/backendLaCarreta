/*
  Warnings:

  - You are about to drop the column `cant_compra` on the `detalles_orden` table. All the data in the column will be lost.
  - You are about to drop the column `cant_recibido` on the `detalles_orden` table. All the data in the column will be lost.
  - You are about to drop the column `proveedorId` on the `detalles_orden` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "detalles_orden" DROP CONSTRAINT "detalles_orden_proveedorId_fkey";

-- AlterTable
ALTER TABLE "detalles_orden" DROP COLUMN "cant_compra",
DROP COLUMN "cant_recibido",
DROP COLUMN "proveedorId",
ALTER COLUMN "fecha_ingreso" SET DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "usuarios" ADD COLUMN     "resetToken" TEXT,
ADD COLUMN     "resetTokenExpiracion" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "Compras" (
    "item" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "deu" TEXT NOT NULL,
    "cantidad" INTEGER NOT NULL,
    "proveedorId" INTEGER NOT NULL,
    "pedido_venta" INTEGER NOT NULL,
    "pedido_compra" INTEGER NOT NULL,
    "recibido" INTEGER NOT NULL,
    "estado" BOOLEAN NOT NULL DEFAULT true,
    "fecha" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Compras_pkey" PRIMARY KEY ("item")
);

-- AddForeignKey
ALTER TABLE "Compras" ADD CONSTRAINT "Compras_proveedorId_fkey" FOREIGN KEY ("proveedorId") REFERENCES "Proveedor"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
