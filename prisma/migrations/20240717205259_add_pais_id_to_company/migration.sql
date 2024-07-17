/*
  Warnings:

  - You are about to drop the column `paisId` on the `Banco` table. All the data in the column will be lost.
  - You are about to drop the column `activo` on the `Pais` table. All the data in the column will be lost.
  - You are about to drop the column `codigo` on the `Pais` table. All the data in the column will be lost.
  - You are about to drop the column `created_at` on the `Pais` table. All the data in the column will be lost.
  - You are about to drop the column `updated_at` on the `Pais` table. All the data in the column will be lost.
  - You are about to drop the column `conf_pais_id` on the `SocioNegocio` table. All the data in the column will be lost.
  - Added the required column `countryId` to the `Banco` table without a default value. This is not possible if the table is not empty.
  - Added the required column `paisId` to the `Company` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Pais` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Banco" DROP CONSTRAINT "Banco_paisId_fkey";

-- AlterTable
ALTER TABLE "Banco" DROP COLUMN "paisId",
ADD COLUMN     "countryId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Company" ADD COLUMN     "paisId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Pais" DROP COLUMN "activo",
DROP COLUMN "codigo",
DROP COLUMN "created_at",
DROP COLUMN "updated_at",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "SocioNegocio" DROP COLUMN "conf_pais_id",
ADD COLUMN     "conf_country_id" INTEGER;

-- CreateTable
CREATE TABLE "Country" (
    "id" SERIAL NOT NULL,
    "nombre" TEXT NOT NULL,
    "codigo" TEXT NOT NULL,
    "activo" BOOLEAN NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Country_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Company" ADD CONSTRAINT "Company_paisId_fkey" FOREIGN KEY ("paisId") REFERENCES "Pais"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Banco" ADD CONSTRAINT "Banco_countryId_fkey" FOREIGN KEY ("countryId") REFERENCES "Country"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
