/*
  Warnings:

  - The primary key for the `Company` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Company` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `deu` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `deu` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `companyId` column on the `deu` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `store` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `store` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- DropForeignKey
ALTER TABLE "deu" DROP CONSTRAINT "deu_companyId_fkey";

-- DropIndex
DROP INDEX "Company_id_key";

-- DropIndex
DROP INDEX "deu_id_key";

-- AlterTable
ALTER TABLE "Company" DROP CONSTRAINT "Company_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "Company_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "deu" DROP CONSTRAINT "deu_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "companyId",
ADD COLUMN     "companyId" INTEGER,
ADD CONSTRAINT "deu_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "store" DROP CONSTRAINT "store_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "store_pkey" PRIMARY KEY ("id");

-- CreateIndex
CREATE INDEX "deu_correlativo_id_idx" ON "deu"("correlativo", "id");

-- CreateIndex
CREATE UNIQUE INDEX "store_id_key" ON "store"("id");

-- CreateIndex
CREATE INDEX "store_id_name_idx" ON "store"("id", "name");

-- CreateIndex
CREATE UNIQUE INDEX "store_id_userIdToCraete_deuId_key" ON "store"("id", "userIdToCraete", "deuId");

-- AddForeignKey
ALTER TABLE "deu" ADD CONSTRAINT "deu_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE SET NULL ON UPDATE CASCADE;
