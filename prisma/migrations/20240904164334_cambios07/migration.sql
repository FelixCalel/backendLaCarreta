/*
  Warnings:

  - You are about to drop the column `descripcion` on the `tiendas` table. All the data in the column will be lost.
  - You are about to drop the column `imagen` on the `tiendas` table. All the data in the column will be lost.
  - You are about to drop the column `usuarioActualizacionId` on the `tiendas` table. All the data in the column will be lost.
  - You are about to drop the column `usuarioCreacionId` on the `tiendas` table. All the data in the column will be lost.
  - You are about to drop the column `usuarioEliminacionId` on the `tiendas` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[id,usuarioCreadoPorId]` on the table `tiendas` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `ciudadId` to the `tiendas` table without a default value. This is not possible if the table is not empty.
  - Added the required column `descuento` to the `tiendas` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "tiendas_id_usuarioCreacionId_deudorId_key";

-- AlterTable
ALTER TABLE "tiendas" DROP COLUMN "descripcion",
DROP COLUMN "imagen",
DROP COLUMN "usuarioActualizacionId",
DROP COLUMN "usuarioCreacionId",
DROP COLUMN "usuarioEliminacionId",
ADD COLUMN     "ciudadId" INTEGER NOT NULL,
ADD COLUMN     "descuento" TEXT NOT NULL,
ADD COLUMN     "usuarioActualizadoPorId" INTEGER,
ADD COLUMN     "usuarioCreadoPorId" INTEGER,
ADD COLUMN     "usuarioEliminadoPorId" INTEGER;

-- CreateIndex
CREATE UNIQUE INDEX "tiendas_id_usuarioCreadoPorId_key" ON "tiendas"("id", "usuarioCreadoPorId");

-- AddForeignKey
ALTER TABLE "tiendas" ADD CONSTRAINT "tiendas_ciudadId_fkey" FOREIGN KEY ("ciudadId") REFERENCES "ciudades"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
