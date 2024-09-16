/*
  Warnings:

  - You are about to drop the column `actualizadoEl` on the `detalles_orden` table. All the data in the column will be lost.
  - You are about to drop the column `creadoEl` on the `detalles_orden` table. All the data in the column will be lost.
  - You are about to drop the column `eliminadoEl` on the `detalles_orden` table. All the data in the column will be lost.
  - You are about to drop the column `usuarioAceptacionId` on the `detalles_orden` table. All the data in the column will be lost.
  - You are about to drop the column `usuarioActualizacionId` on the `detalles_orden` table. All the data in the column will be lost.
  - You are about to drop the column `usuarioCreacionId` on the `detalles_orden` table. All the data in the column will be lost.
  - You are about to drop the column `usuarioEliminacionId` on the `detalles_orden` table. All the data in the column will be lost.
  - You are about to drop the `progresos` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "detalles_orden" DROP CONSTRAINT "detalles_orden_faseId_fkey";

-- AlterTable
ALTER TABLE "detalles_orden" DROP COLUMN "actualizadoEl",
DROP COLUMN "creadoEl",
DROP COLUMN "eliminadoEl",
DROP COLUMN "usuarioAceptacionId",
DROP COLUMN "usuarioActualizacionId",
DROP COLUMN "usuarioCreacionId",
DROP COLUMN "usuarioEliminacionId";

-- AlterTable
ALTER TABLE "pedidos" ALTER COLUMN "fechaOrden" DROP DEFAULT;

-- DropTable
DROP TABLE "progresos";
