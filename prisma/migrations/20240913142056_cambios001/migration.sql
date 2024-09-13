-- AlterTable
ALTER TABLE "rutas" ADD COLUMN     "paisId" INTEGER;

-- AddForeignKey
ALTER TABLE "rutas" ADD CONSTRAINT "rutas_paisId_fkey" FOREIGN KEY ("paisId") REFERENCES "Pais"("id") ON DELETE SET NULL ON UPDATE CASCADE;
