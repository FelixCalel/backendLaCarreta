/*
  Warnings:

  - You are about to drop the column `empresaId` on the `detalles_orden` table. All the data in the column will be lost.
  - You are about to drop the column `estaActivo` on the `detalles_orden` table. All the data in the column will be lost.
  - You are about to drop the column `faseId` on the `detalles_orden` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "detalles_orden" DROP COLUMN "empresaId",
DROP COLUMN "estaActivo",
DROP COLUMN "faseId";
