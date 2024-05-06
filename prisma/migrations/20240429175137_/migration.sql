/*
  Warnings:

  - Made the column `empresa_id` on table `SocioNegocio` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "SocioNegocio" ALTER COLUMN "empresa_id" SET NOT NULL;

-- AlterTable
ALTER TABLE "Usuario" ALTER COLUMN "nombre_empresa" DROP NOT NULL;

-- CreateTable
CREATE TABLE "Empresa" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "bdsap" TEXT NOT NULL,
    "ipsap" TEXT NOT NULL,
    "activo" BOOLEAN NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Empresa_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "SocioNegocio" ADD CONSTRAINT "SocioNegocio_empresa_id_fkey" FOREIGN KEY ("empresa_id") REFERENCES "Empresa"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
