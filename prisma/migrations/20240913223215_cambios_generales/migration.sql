/*
  Warnings:

  - You are about to drop the column `eliminadoEn` on the `detalles_orden` table. All the data in the column will be lost.
  - You are about to drop the column `estaActivo` on the `pedidos` table. All the data in the column will be lost.
  - You are about to drop the column `estado` on the `pedidos` table. All the data in the column will be lost.
  - You are about to drop the column `fechaPedido` on the `pedidos` table. All the data in the column will be lost.
  - You are about to drop the column `totalMonto` on the `pedidos` table. All the data in the column will be lost.
  - You are about to drop the column `usuarioCreacionId` on the `pedidos` table. All the data in the column will be lost.
  - Added the required column `eliminadoEl` to the `detalles_orden` table without a default value. This is not possible if the table is not empty.
  - Added the required column `ciudadId` to the `pedidos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `deudorId` to the `pedidos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `estadoId` to the `pedidos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tiendaId` to the `pedidos` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "detalles_orden" DROP COLUMN "eliminadoEn",
ADD COLUMN     "eliminadoEl" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "pedidos" DROP COLUMN "estaActivo",
DROP COLUMN "estado",
DROP COLUMN "fechaPedido",
DROP COLUMN "totalMonto",
DROP COLUMN "usuarioCreacionId",
ADD COLUMN     "ciudadId" INTEGER NOT NULL,
ADD COLUMN     "deudorId" INTEGER NOT NULL,
ADD COLUMN     "estadoId" INTEGER NOT NULL,
ADD COLUMN     "fechaOrden" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "tiendaId" INTEGER NOT NULL;

-- CreateTable
CREATE TABLE "tipos_estado" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT,

    CONSTRAINT "tipos_estado_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "pedidos" ADD CONSTRAINT "pedidos_ciudadId_fkey" FOREIGN KEY ("ciudadId") REFERENCES "ciudades"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pedidos" ADD CONSTRAINT "pedidos_deudorId_fkey" FOREIGN KEY ("deudorId") REFERENCES "deudores"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pedidos" ADD CONSTRAINT "pedidos_usuarioId_fkey" FOREIGN KEY ("usuarioId") REFERENCES "usuarios"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pedidos" ADD CONSTRAINT "pedidos_estadoId_fkey" FOREIGN KEY ("estadoId") REFERENCES "tipos_estado"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
