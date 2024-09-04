/*
  Warnings:

  - You are about to drop the `_RutaTienda` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `rutaId` to the `tiendas` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "_RutaTienda" DROP CONSTRAINT "_RutaTienda_A_fkey";

-- DropForeignKey
ALTER TABLE "_RutaTienda" DROP CONSTRAINT "_RutaTienda_B_fkey";

-- DropIndex
DROP INDEX "rutas_id_usuarioId_key";

-- DropIndex
DROP INDEX "tiendas_id_usuarioCreadoPorId_key";

-- AlterTable
ALTER TABLE "tiendas" ADD COLUMN     "rutaId" INTEGER NOT NULL;

-- DropTable
DROP TABLE "_RutaTienda";

-- AddForeignKey
ALTER TABLE "tiendas" ADD CONSTRAINT "tiendas_rutaId_fkey" FOREIGN KEY ("rutaId") REFERENCES "rutas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
