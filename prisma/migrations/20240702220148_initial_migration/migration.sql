/*
  Warnings:

  - The primary key for the `Company` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Company` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `companyId` column on the `deu` table would be dropped and recreated. This will lead to data loss if there is data in the column.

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
ALTER TABLE "deu" DROP COLUMN "companyId",
ADD COLUMN     "companyId" INTEGER;

-- AddForeignKey
ALTER TABLE "deu" ADD CONSTRAINT "deu_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE SET NULL ON UPDATE CASCADE;
