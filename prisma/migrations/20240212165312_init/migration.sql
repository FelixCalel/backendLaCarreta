/*
  Warnings:

  - You are about to drop the column `update_by` on the `SocioNegocio` table. All the data in the column will be lost.
  - You are about to drop the `_SocioNegocioToUsuario` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "_SocioNegocioToUsuario" DROP CONSTRAINT "_SocioNegocioToUsuario_A_fkey";

-- DropForeignKey
ALTER TABLE "_SocioNegocioToUsuario" DROP CONSTRAINT "_SocioNegocioToUsuario_B_fkey";

-- AlterTable
ALTER TABLE "SocioNegocio" DROP COLUMN "update_by",
ADD COLUMN     "createdById" INTEGER,
ADD COLUMN     "updatedById" INTEGER;

-- DropTable
DROP TABLE "_SocioNegocioToUsuario";

-- AddForeignKey
ALTER TABLE "SocioNegocio" ADD CONSTRAINT "SocioNegocio_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "Usuario"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SocioNegocio" ADD CONSTRAINT "SocioNegocio_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "Usuario"("id") ON DELETE SET NULL ON UPDATE CASCADE;
