/*
  Warnings:

  - You are about to drop the column `proveedorId` on the `Compras` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[codigo,nombre,deudorId]` on the table `Compras` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "Compras" DROP CONSTRAINT "Compras_proveedorId_fkey";

-- AlterTable
ALTER TABLE "Compras" DROP COLUMN "proveedorId";

-- CreateTable
CREATE TABLE "CompraDetalleOrden" (
    "id" SERIAL NOT NULL,
    "compraId" INTEGER NOT NULL,
    "detalleOrdenId" INTEGER NOT NULL,

    CONSTRAINT "CompraDetalleOrden_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "unique_codigo_nombre_deudor" ON "Compras"("codigo", "nombre", "deudorId");

-- AddForeignKey
ALTER TABLE "CompraDetalleOrden" ADD CONSTRAINT "CompraDetalleOrden_compraId_fkey" FOREIGN KEY ("compraId") REFERENCES "Compras"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CompraDetalleOrden" ADD CONSTRAINT "CompraDetalleOrden_detalleOrdenId_fkey" FOREIGN KEY ("detalleOrdenId") REFERENCES "detalles_orden"("id") ON DELETE CASCADE ON UPDATE CASCADE;
