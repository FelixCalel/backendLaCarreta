/*
  Warnings:

  - The primary key for the `Compras` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `deu` on the `Compras` table. All the data in the column will be lost.
  - You are about to drop the column `item` on the `Compras` table. All the data in the column will be lost.
  - Added the required column `codigo` to the `Compras` table without a default value. This is not possible if the table is not empty.
  - Added the required column `deudorId` to the `Compras` table without a default value. This is not possible if the table is not empty.
  - Added the required column `productoId` to the `Compras` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Compras" DROP CONSTRAINT "Compras_proveedorId_fkey";

-- AlterTable
ALTER TABLE "Compras" DROP CONSTRAINT "Compras_pkey",
DROP COLUMN "deu",
DROP COLUMN "item",
ADD COLUMN     "codigo" TEXT NOT NULL,
ADD COLUMN     "deudorId" INTEGER NOT NULL,
ADD COLUMN     "id" SERIAL NOT NULL,
ADD COLUMN     "productoId" INTEGER NOT NULL,
ALTER COLUMN "cantidad" DROP NOT NULL,
ALTER COLUMN "proveedorId" DROP NOT NULL,
ALTER COLUMN "pedido_venta" DROP NOT NULL,
ALTER COLUMN "pedido_compra" DROP NOT NULL,
ADD CONSTRAINT "Compras_pkey" PRIMARY KEY ("id");

-- AddForeignKey
ALTER TABLE "Compras" ADD CONSTRAINT "Compras_proveedorId_fkey" FOREIGN KEY ("proveedorId") REFERENCES "Proveedor"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Compras" ADD CONSTRAINT "Compras_deudorId_fkey" FOREIGN KEY ("deudorId") REFERENCES "deudores"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Compras" ADD CONSTRAINT "Compras_productoId_fkey" FOREIGN KEY ("productoId") REFERENCES "productos"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
