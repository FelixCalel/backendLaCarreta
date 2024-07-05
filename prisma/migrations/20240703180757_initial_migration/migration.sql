/*
  Warnings:

  - The primary key for the `Company` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `deu` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The primary key for the `pricelistonproducts` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - A unique constraint covering the columns `[id]` on the table `Company` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id]` on the table `deu` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[id]` on the table `pricelistonproducts` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "deu" DROP CONSTRAINT "deu_companyId_fkey";

-- AlterTable
ALTER TABLE "Company" DROP CONSTRAINT "Company_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "Company_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "Company_id_seq";

-- AlterTable
ALTER TABLE "deu" DROP CONSTRAINT "deu_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ALTER COLUMN "companyId" SET DATA TYPE TEXT,
ADD CONSTRAINT "deu_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "deu_id_seq";

-- AlterTable
ALTER TABLE "pricelistonproducts" DROP CONSTRAINT "pricelistonproducts_pkey",
ALTER COLUMN "id" DROP DEFAULT,
ALTER COLUMN "id" SET DATA TYPE TEXT,
ADD CONSTRAINT "pricelistonproducts_pkey" PRIMARY KEY ("id");
DROP SEQUENCE "pricelistonproducts_id_seq";

-- CreateIndex
CREATE UNIQUE INDEX "Company_id_key" ON "Company"("id");

-- CreateIndex
CREATE UNIQUE INDEX "deu_id_key" ON "deu"("id");

-- CreateIndex
CREATE UNIQUE INDEX "pricelistonproducts_id_key" ON "pricelistonproducts"("id");

-- AddForeignKey
ALTER TABLE "deu" ADD CONSTRAINT "deu_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "Company"("id") ON DELETE SET NULL ON UPDATE CASCADE;
