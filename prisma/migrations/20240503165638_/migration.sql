/*
  Warnings:

  - Added the required column `dpi` to the `SocioNegocio` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nombre_cheque` to the `SocioNegocio` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nombre_solicitante` to the `SocioNegocio` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nombre_transferencia` to the `SocioNegocio` table without a default value. This is not possible if the table is not empty.
  - Added the required column `numero_cuenta` to the `SocioNegocio` table without a default value. This is not possible if the table is not empty.
  - Added the required column `origen` to the `SocioNegocio` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tipo_socios_id` to the `SocioNegocio` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "SocioNegocio" ADD COLUMN     "dpi" TEXT NOT NULL,
ADD COLUMN     "nombre_cheque" TEXT NOT NULL,
ADD COLUMN     "nombre_solicitante" TEXT NOT NULL,
ADD COLUMN     "nombre_transferencia" TEXT NOT NULL,
ADD COLUMN     "numero_cuenta" TEXT NOT NULL,
ADD COLUMN     "origen" TEXT NOT NULL,
ADD COLUMN     "tipo_socios_id" INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE "SocioNegocio" ADD CONSTRAINT "SocioNegocio_tipo_socios_id_fkey" FOREIGN KEY ("tipo_socios_id") REFERENCES "tipo_socios"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
