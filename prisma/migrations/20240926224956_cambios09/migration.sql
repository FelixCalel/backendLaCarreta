/*
  Warnings:

  - Added the required column `empresaId` to the `deudores` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "deudores" ADD COLUMN     "empresaId" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "deudores" ADD CONSTRAINT "deudores_empresaId_fkey" FOREIGN KEY ("empresaId") REFERENCES "empresas"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
